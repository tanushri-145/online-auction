-- ==========================================
-- BIDSPHERE - SAMPLE AUCTION DATA
-- ==========================================

INSERT INTO public.auctions (
    id,
    title,
    description,
    seller_name,
    category,
    image_url,
    starting_price,
    current_bid,
    end_time,
    status
)
VALUES

(
    '11111111-1111-4111-8111-111111111111',
    'Premium Gaming Laptop',
    'High performance gaming laptop with powerful graphics and excellent performance.',
    'Alex',
    'Electronics',
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=700',
    45000,
    52000,
    NOW() + INTERVAL '2 days',
    'active'
),

(
    '22222222-2222-4222-8222-222222222222',
    'Vintage Luxury Watch',
    'Elegant classic luxury timepiece for collectors.',
    'Sarah',
    'Fashion',
    'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700',
    15000,
    18500,
    NOW() + INTERVAL '3 days',
    'active'
),

(
    '33333333-3333-4333-8333-333333333333',
    'Professional Camera',
    'Professional photography camera for capturing beautiful moments.',
    'John',
    'Photography',
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700',
    30000,
    35000,
    NOW() + INTERVAL '1 day',
    'active'
)

ON CONFLICT (id) DO NOTHING;


-- SAMPLE BID HISTORY

INSERT INTO public.bids (
    auction_id,
    bidder_name,
    amount
)
VALUES

(
    '11111111-1111-4111-8111-111111111111',
    'David',
    48000
),

(
    '11111111-1111-4111-8111-111111111111',
    'Emma',
    52000
),

(
    '22222222-2222-4222-8222-222222222222',
    'Michael',
    18500
),

(
    '33333333-3333-4333-8333-333333333333',
    'Sophia',
    35000
);


-- ==========================================
-- SAMPLE DATA INSERTED
-- ==========================================
