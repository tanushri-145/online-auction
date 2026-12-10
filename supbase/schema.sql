-- ==========================================
-- BIDSPHERE - ONLINE AUCTION SYSTEM
-- DATABASE SCHEMA
-- ==========================================


-- 1. CREATE AUCTIONS TABLE

CREATE TABLE IF NOT EXISTS public.auctions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    title TEXT NOT NULL,
    description TEXT NOT NULL,
    seller_name TEXT NOT NULL,
    category TEXT NOT NULL,

    image_url TEXT,

    starting_price NUMERIC(12,2) NOT NULL
        CHECK (starting_price > 0),

    current_bid NUMERIC(12,2),

    end_time TIMESTAMPTZ NOT NULL,

    status TEXT NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'ended')),

    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- 2. CREATE BIDS TABLE

CREATE TABLE IF NOT EXISTS public.bids (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    auction_id UUID NOT NULL
        REFERENCES public.auctions(id)
        ON DELETE CASCADE,

    bidder_name TEXT NOT NULL,

    amount NUMERIC(12,2) NOT NULL
        CHECK (amount > 0),

    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- 3. CREATE INDEXES

CREATE INDEX IF NOT EXISTS idx_auctions_category
ON public.auctions(category);

CREATE INDEX IF NOT EXISTS idx_auctions_end_time
ON public.auctions(end_time);

CREATE INDEX IF NOT EXISTS idx_bids_auction_id
ON public.bids(auction_id);


-- 4. ENABLE ROW LEVEL SECURITY

ALTER TABLE public.auctions
ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.bids
ENABLE ROW LEVEL SECURITY;


-- 5. AUCTION POLICIES

CREATE POLICY "Anyone can view auctions"
ON public.auctions
FOR SELECT
TO anon, authenticated
USING (true);


CREATE POLICY "Anyone can create auctions"
ON public.auctions
FOR INSERT
TO anon, authenticated
WITH CHECK (
    LENGTH(TRIM(title)) > 0
    AND LENGTH(TRIM(seller_name)) > 0
    AND starting_price > 0
    AND end_time > NOW()
);


-- 6. BID POLICIES

CREATE POLICY "Anyone can view bids"
ON public.bids
FOR SELECT
TO anon, authenticated
USING (true);


-- 7. GRANT REQUIRED PERMISSIONS

GRANT SELECT, INSERT
ON public.auctions
TO anon, authenticated;

GRANT SELECT
ON public.bids
TO anon, authenticated;


-- 8. FUNCTION TO PLACE A BID

CREATE OR REPLACE FUNCTION public.place_bid(
    p_auction_id UUID,
    p_bidder_name TEXT,
    p_amount NUMERIC
)
RETURNS NUMERIC
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    auction_record public.auctions%ROWTYPE;
    minimum_bid NUMERIC;
BEGIN

    IF p_bidder_name IS NULL
       OR LENGTH(TRIM(p_bidder_name)) = 0 THEN
        RAISE EXCEPTION 'Please enter a valid bidder name';
    END IF;

    IF p_amount IS NULL OR p_amount <= 0 THEN
        RAISE EXCEPTION 'Invalid bid amount';
    END IF;

    SELECT *
    INTO auction_record
    FROM public.auctions
    WHERE id = p_auction_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Auction not found';
    END IF;

    IF auction_record.status <> 'active'
       OR auction_record.end_time <= NOW() THEN
        RAISE EXCEPTION 'Auction has ended';
    END IF;

    minimum_bid := GREATEST(
        auction_record.starting_price,
        COALESCE(auction_record.current_bid, 0)
    );

    IF p_amount <= minimum_bid THEN
        RAISE EXCEPTION 'Bid must be higher than current bid';
    END IF;

    INSERT INTO public.bids (
        auction_id,
        bidder_name,
        amount
    )
    VALUES (
        p_auction_id,
        TRIM(p_bidder_name),
        p_amount
    );

    UPDATE public.auctions
    SET current_bid = p_amount
    WHERE id = p_auction_id;

    RETURN p_amount;

END;
$$;


-- 9. ALLOW CLIENTS TO CALL BID FUNCTION

GRANT EXECUTE
ON FUNCTION public.place_bid(UUID, TEXT, NUMERIC)
TO anon, authenticated;


-- 10. STORAGE POLICIES
-- Create the auction-images bucket in Supabase Storage first.

CREATE POLICY "Public can upload auction images"
ON storage.objects
FOR INSERT
TO anon, authenticated
WITH CHECK (
    bucket_id = 'auction-images'
);

CREATE POLICY "Public can view auction images"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (
    bucket_id = 'auction-images'
);


-- ==========================================
-- SCHEMA SETUP COMPLETE
-- ==========================================
