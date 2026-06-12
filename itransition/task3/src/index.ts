import express, { Request, Response} from 'express'

const app = express()

function gcd(a: bigint, b: bigint): bigint {
    return b === 0n ? a : gcd(b, a % b)
}

function isNatural(value: string | undefined): boolean {
    return value !== undefined && /^\d+$/.test(value) && BigInt(value) >= 1n;
}

app.get('/asanalitalgat_16_gmail_com', (req: Request, res: Response) => {
    const x = req.query.x as string | undefined;
    const y = req.query.y as string | undefined;

    res.set('Content-Type', 'text/plain');

    if (!isNatural(x) || !isNatural(y)) {
        return res.send('NaN')
    }

    const xi = BigInt(x as string);
    const yi = BigInt(y as string);
    const lcm = (xi * yi) / gcd(xi, yi)

    res.send(String(lcm))
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
