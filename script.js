// Function for modular exponentiation (base^exp % mod)
function power(base, exp, mod) {
    let res = 1;
    base %= mod;
    while (exp > 0) {
        if (exp % 2 === 1) res = (res * base) % mod;
        base = (base * base) % mod;
        exp = Math.floor(exp / 2);
    }
    return res;
}

function calculateAlicePublicKey() {
    const p = parseInt(document.getElementById('p').value);
    const g = parseInt(document.getElementById('g').value);
    const a = parseInt(document.getElementById('alicePrivateKey').value);

    if (isNaN(p) || isNaN(g) || isNaN(a)) {
        alert("Please enter valid numbers for p, g, and Alice's private key.");
        return;
    }

    const A = power(g, a, p);
    document.getElementById('alicePublicKey').value = A;
    // For demonstration, automatically populate Bob's input with Alice's public key
    document.getElementById('alicePublicKeyForBob').value = A; 
}

function calculateBobPublicKey() {
    const p = parseInt(document.getElementById('p').value);
    const g = parseInt(document.getElementById('g').value);
    const b = parseInt(document.getElementById('bobPrivateKey').value);

    if (isNaN(p) || isNaN(g) || isNaN(b)) {
        alert("Please enter valid numbers for p, g, and Bob's private key.");
        return;
    }

    const B = power(g, b, p);
    document.getElementById('bobPublicKey').value = B;
    // For demonstration, automatically populate Alice's input with Bob's public key
    document.getElementById('bobPublicKeyForAlice').value = B;
}

function calculateAliceSharedSecret() {
    const p = parseInt(document.getElementById('p').value);
    const a = parseInt(document.getElementById('alicePrivateKey').value);
    const B = parseInt(document.getElementById('bobPublicKeyForAlice').value);

    if (isNaN(p) || isNaN(a) || isNaN(B)) {
        alert("Please ensure p, Alice's private key, and Bob's public key are entered.");
        return;
    }

    const S_alice = power(B, a, p);
    document.getElementById('aliceSharedSecret').value = S_alice;
}

function calculateBobSharedSecret() {
    const p = parseInt(document.getElementById('p').value);
    const b = parseInt(document.getElementById('bobPrivateKey').value);
    const A = parseInt(document.getElementById('alicePublicKeyForBob').value);

    if (isNaN(p) || isNaN(b) || isNaN(A)) {
        alert("Please ensure p, Bob's private key, and Alice's public key are entered.");
        return;
    }

    const S_bob = power(A, b, p);
    document.getElementById('bobSharedSecret').value = S_bob;
}