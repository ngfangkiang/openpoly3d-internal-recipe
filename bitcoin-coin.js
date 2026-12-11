// Asset: bitcoin_coin | Pack: fintech_business | OpenPoly3D V1.0 Recipe
// Sculpted 3D Bitcoin coin showcase with reeded rim, dual-face 3D relief & decals, optional plinth & orbiting ledger rings.

export const meta = {
    id: 'bitcoin_coin',
    name: '3D Bitcoin Coin Showcase',
    pack: 'fintech_business',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'fintech_currency'],
    sceneTags: ['bitcoin', 'crypto', 'coin', 'fintech', 'gold', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_gold', options: ['mint_gold', 'obsidian_btc', 'platinum_ledger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coinThickness: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.22, step: 0.02 },
        orbitCount: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Gold Hero Coin', values: { colorway: 'mint_gold', accentColor: '', coinThickness: 0.14, orbitCount: 1, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Platinum Coin', values: { colorway: 'platinum_ledger', accentColor: '', coinThickness: 0.10, orbitCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bullion Showcase', values: { colorway: 'mint_gold', accentColor: '#FF9E2C', coinThickness: 0.20, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Obsidian Ledger', values: { colorway: 'obsidian_btc', accentColor: '#FF9E2C', coinThickness: 0.16, orbitCount: 2, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cyber Floating Token', values: { colorway: 'obsidian_btc', accentColor: '#00E5FF', coinThickness: 0.18, orbitCount: 1, hasPedestal: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['crypto_hardware_wallet', 'fintech_candlestick_chart', 'ethereum_crystal_badge', 'digital_vault_safe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_gold', 'obsidian_btc', 'platinum_ledger'], 'mint_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coinThickness = clamp(options.coinThickness, 0.10, 0.22, 0.14);
    const orbitCount = clampInt(options.orbitCount, 0, 2, 1);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coinThickness, orbitCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        mint_gold: { gold: '#F2A900', trim: '#D48A1C', field: '#B87314', plinth: '#232730', glow: '#FF9E2C' },
        obsidian_btc: { gold: '#F7931A', trim: '#3A414A', field: '#252A34', plinth: '#1A1E26', glow: '#FF9E2C' },
        platinum_ledger: { gold: '#D8E2EC', trim: '#7A8696', field: '#4E5866', plinth: '#242933', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rCoinVal = 0.42 * S;
    const coinThickVal = coinThickness * S;
    const plinthHVal = hasPedestal ? 0.16 * S : 0;
    const stemHVal = hasPedestal ? 0.16 * S : 0;
    const coinCenterYVal = hasPedestal ? (plinthHVal + stemHVal + rCoinVal - 0.015 * S) : 0;

    const L = strictLayout({
        S,
        rCoin: rCoinVal,
        rField: rCoinVal * 0.84,
        rRim: rCoinVal * 0.92,
        rGlowRing: rCoinVal * 0.80,
        coinThick: coinThickVal,
        fieldThick: coinThickVal * 0.68,
        plinthW: 0.74 * S,
        plinthH: plinthHVal,
        plinthD: 0.54 * S,
        stemH: stemHVal,
        coinCenterY: coinCenterYVal,
        rRing1: rCoinVal + 0.14 * S,
        rRing2: rCoinVal + 0.21 * S
    });

    const matGold = makeMat('mat_btc_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.45
    });
    const matTrim = makeMat('mat_btc_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
    });
    const matField = makeMat('mat_btc_field', 'secondary_trim', {
        color: pal.field, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matPlinth = makeMat('mat_btc_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_btc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_btc_gold) matByName.mat_btc_gold.color.set(p.gold);
        if (matByName.mat_btc_trim) matByName.mat_btc_trim.color.set(p.trim);
        if (matByName.mat_btc_field) matByName.mat_btc_field.color.set(p.field);
        if (matByName.mat_btc_plinth) matByName.mat_btc_plinth.color.set(p.plinth);
        if (matByName.mat_btc_glow) {
            matByName.mat_btc_glow.color.set(g);
            setDayEmissive(matByName.mat_btc_glow, g, 0.35);
            setNightEmissive(matByName.mat_btc_glow, g, 1.55);
        }
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coinCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: {
            spinRpm: 12,
            spinAxis: 'y',
            bobAmpMeters: hasPedestal ? 0 : 0.018 * S,
            bobHz: hasPedestal ? 0 : 0.75
        }
    }));

    // 1. Coin inner field disc (flat +Z / -Z faces for flush circular decals)
    const halfFieldT = L.fieldThick * 0.5;
    const fieldLatheGeo = makeLatheProfile([
        [0, -halfFieldT],
        [L.rField, -halfFieldT],
        [L.rCoin * 0.96, -halfFieldT * 0.85],
        [L.rCoin * 0.96, halfFieldT * 0.85],
        [L.rField, halfFieldT],
        [0, halfFieldT]
    ], 36);
    fieldLatheGeo.rotateX(Math.PI * 0.5);
    const fieldCore = markNamedPart(makeMesh('btc_field_core', fieldLatheGeo, matField));
    corePivot.add(fieldCore);

    // 2. Outer reeded/milled coin edge band
    const reededPts = makeCogPoints(36, L.rCoin + 0.010 * S, L.rCoin - 0.008 * S, 0.46);
    const reededGeo = makeBeveledExtrude(reededPts, L.coinThick * 0.62, 0.006 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true
    });
    const reededBand = markNamedPart(makeMesh('btc_reeded_band', reededGeo, matTrim));
    corePivot.add(reededBand);

    // 3. Raised front & back outer bezel rims + localized glowing accent rings
    const rimGeo = new THREE.TorusGeometry(L.rRim, L.coinThick * 0.24, 12, 36);
    const rimFront = markNamedPart(makeMesh('btc_rim_front', rimGeo, matGold));
    rimFront.position.set(0, 0, L.coinThick * 0.26);
    const rimBack = markNamedPart(makeMesh('btc_rim_back', rimGeo, matGold));
    rimBack.position.set(0, 0, -L.coinThick * 0.26);
    corePivot.add(rimFront, rimBack);
    rimGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(L.rGlowRing, 0.009 * S, 8, 36);
    const glowRingFront = makeMesh('btc_glow_ring_front', glowRingGeo, matGlow, false);
    glowRingFront.position.set(0, 0, halfFieldT + 0.006 * S);
    const glowRingBack = makeMesh('btc_glow_ring_back', glowRingGeo, matGlow, false);
    glowRingBack.position.set(0, 0, -halfFieldT - 0.006 * S);
    corePivot.add(glowRingFront, glowRingBack);
    glowRingGeo.dispose();

    // 4. Dual-face 512px circular mint & circuit canvas decals
    const matFaceDecal = makeCanvasDecal('mat_btc_face_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255, 214, 120, 0.55)';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = 'rgba(255, 214, 120, 0.35)';
        ctx2d.lineWidth = 2.5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx2d.stroke();

        // Radial circuit traces
        ctx2d.strokeStyle = 'rgba(255, 226, 150, 0.42)';
        ctx2d.lineWidth = 3;
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            const r0 = r * 0.48;
            const r1 = r * (i % 2 === 0 ? 0.86 : 0.72);
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
            ctx2d.fillStyle = 'rgba(255, 232, 170, 0.72)';
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1, 4.5, 0, Math.PI * 2);
            ctx2d.fill();
        }

        ctx2d.fillStyle = 'rgba(255, 236, 185, 0.85)';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DIGITAL · DECENTRALIZED', cx, cy - r * 0.81, w * 0.56);
        ctx2d.fillText('21M · PEER TO PEER', cx, cy + r * 0.81, w * 0.52);
    }, {
        width: 512, height: 512, clipCircle: true, transparent: true,
        roughness: 0.32, metalness: 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const decalDia = L.rField * 1.82;
    mountSurfaceDecal('btc_face_decal_front', fieldCore, matFaceDecal, [decalDia, decalDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
    });
    mountSurfaceDecal('btc_face_decal_back', fieldCore, matFaceDecal, [decalDia, decalDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
    });

    // 5. Front 3D Sculpted Tilted Bitcoin Emblem (B + 4 vertical bars)
    const emblemGroup = new THREE.Group();
    emblemGroup.name = 'btc_emblem_group';
    emblemGroup.position.set(0, 0, halfFieldT + 0.016 * S);
    emblemGroup.rotation.z = -0.244; // -14 deg canonical tilt
    corePivot.add(emblemGroup);

    const rB = L.rField * 0.60;
    const bDepth = Math.max(0.024 * S, L.coinThick * 0.24);
    const bOuter = [
        [-0.34 * rB, -0.74 * rB],
        [0.18 * rB, -0.74 * rB],
        [0.44 * rB, -0.60 * rB],
        [0.48 * rB, -0.36 * rB],
        [0.38 * rB, -0.10 * rB],
        [0.22 * rB, 0.02 * rB],
        [0.38 * rB, 0.14 * rB],
        [0.42 * rB, 0.38 * rB],
        [0.32 * rB, 0.62 * rB],
        [0.10 * rB, 0.74 * rB],
        [-0.34 * rB, 0.74 * rB]
    ];
    const bHoleTop = [
        [-0.14 * rB, 0.14 * rB],
        [0.14 * rB, 0.14 * rB],
        [0.22 * rB, 0.26 * rB],
        [0.22 * rB, 0.44 * rB],
        [0.12 * rB, 0.56 * rB],
        [-0.14 * rB, 0.56 * rB]
    ];
    const bHoleBot = [
        [-0.14 * rB, -0.56 * rB],
        [0.18 * rB, -0.56 * rB],
        [0.28 * rB, -0.44 * rB],
        [0.28 * rB, -0.22 * rB],
        [0.18 * rB, -0.10 * rB],
        [-0.14 * rB, -0.10 * rB]
    ];
    const bBodyGeo = makeBeveledExtrude(bOuter, bDepth, 0.005 * S, {
        axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2, holes: [bHoleTop, bHoleBot]
    });
    const bBodyMesh = markNamedPart(makeMesh('btc_emblem_body', bBodyGeo, matGold));
    emblemGroup.add(bBodyMesh);

    const strokeW = 0.14 * rB;
    const strokeH = 0.26 * rB;
    const strokeGeo = makeRoundedBox(strokeW, strokeH, bDepth * 0.92, 0.005 * S, 2, 2.5);
    const strokeXs = [-0.14 * rB, 0.12 * rB];
    const strokeYs = [0.80 * rB, -0.80 * rB];
    for (const [xi, sx] of strokeXs.entries()) {
        for (const [yi, sy] of strokeYs.entries()) {
            const tag = `${yi === 0 ? 'top' : 'bot'}_${xi === 0 ? 'l' : 'r'}`;
            const bar = makeMesh(`btc_b_stroke_${tag}`, strokeGeo, matGold);
            bar.position.set(sx, sy, 0);
            emblemGroup.add(bar);
        }
    }
    strokeGeo.dispose();

    // 6. Back 3D Cryptographic Blockchain Node Relief (for rich back_34 inspection)
    const hexPts = [];
    const rHexOuter = L.rField * 0.36;
    const rHexInner = L.rField * 0.22;
    const hexHole = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([Math.cos(a) * rHexOuter, Math.sin(a) * rHexOuter]);
        hexHole.push([Math.cos(a) * rHexInner, Math.sin(a) * rHexInner]);
    }
    const backHexFrame = markNamedPart(makeMesh(
        'btc_back_hex_frame',
        makeBeveledExtrude(hexPts, bDepth * 0.85, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, holes: [hexHole] }),
        matGold
    ));
    backHexFrame.position.set(0, 0, -(halfFieldT + 0.014 * S));
    corePivot.add(backHexFrame);

    const backHexCore = makeMesh(
        'btc_back_hex_core',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rField * 0.14, 0))),
        matGlow,
        false
    );
    backHexCore.scale.set(1, 1, 0.42);
    backHexCore.position.set(0, 0, -(halfFieldT + 0.018 * S));
    corePivot.add(backHexCore);

    const busLen = L.rField * 0.34;
    const busGeo = makeRoundedBox(busLen, 0.020 * S, 0.018 * S, 0.005 * S, 2, 2.5);
    const nodeGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const rMid = L.rField * 0.52;
        const bus = makeMesh(`btc_back_bus_${i}`, busGeo, matTrim);
        bus.position.set(Math.cos(a) * rMid, Math.sin(a) * rMid, -(halfFieldT + 0.010 * S));
        bus.rotation.z = a;
        corePivot.add(bus);

        const rNode = L.rField * 0.70;
        const node = makeMesh(`btc_back_node_${i}`, nodeGeo, matGold);
        node.position.set(Math.cos(a) * rNode, Math.sin(a) * rNode, -(halfFieldT + 0.013 * S));
        node.rotation.z = a;
        corePivot.add(node);
    }
    busGeo.dispose();
    nodeGeo.dispose();

    // 7. Perimeter Hardware: 4 cardinal rim clasps + 8 front security studs
    const claspGeo = makeRoundedBox(0.088 * S, 0.048 * S, L.coinThick * 0.88, 0.010 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const clasp = makeMesh(`btc_rim_clasp_${i}`, claspGeo, matTrim);
        clasp.position.set(Math.cos(a) * (L.rCoin - 0.006 * S), Math.sin(a) * (L.rCoin - 0.006 * S), 0);
        clasp.rotation.z = a + Math.PI * 0.5;
        corePivot.add(clasp);
    }
    claspGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const pin = makeMesh(`btc_rim_pin_${i}`, pinGeo, matTrim);
        pin.position.set(Math.cos(a) * L.rRim, Math.sin(a) * L.rRim, L.coinThick * 0.45);
        corePivot.add(pin);
    }
    pinGeo.dispose();

    // 8. Optional Display Pedestal, Cradle Spindle & Telemetry Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'btc_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh(
            'btc_plinth_trim',
            makeRoundedBox(L.plinthW * 0.84, 0.028 * S, L.plinthD * 0.82, 0.012 * S, 2, roleProfile.smoothness),
            matTrim
        );
        plinthTrim.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`btc_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Central turntable spindle embedded into both plinth and bottom coin clasp
        const spindleGeo = makeLatheProfile([
            [0, 0],
            [0.12 * S, 0],
            [0.10 * S, 0.04 * S],
            [0.055 * S, L.stemH * 0.55],
            [0.085 * S, L.stemH + 0.018 * S],
            [0, L.stemH + 0.018 * S]
        ], 20);
        const spindle = markNamedPart(makeMesh('btc_cradle_spindle', spindleGeo, matTrim));
        spindle.position.set(0, L.plinthH + 0.005 * S, 0);
        animGroup.add(spindle);

        const collarGlow = makeMesh('btc_spindle_glow_ring', new THREE.TorusGeometry(0.105 * S, 0.010 * S, 8, 24), matGlow, false);
        collarGlow.rotation.x = Math.PI * 0.5;
        collarGlow.position.set(0, L.plinthH + 0.032 * S, 0);
        animGroup.add(collarGlow);

        const plaqueBezel = markNamedPart(makeMesh(
            'btc_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.098 * S, 0.044 * S, 0.012 * S, 2, 2.6),
            matTrim
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_btc_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10141D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BTC · GENESIS', 32, h * 0.38, w * 0.56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('BLOCK #000000', 32, h * 0.72, w * 0.50);

            // Mini sparkline chart on right
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.64, h * 0.74);
            ctx2d.lineTo(w * 0.72, h * 0.58);
            ctx2d.lineTo(w * 0.79, h * 0.66);
            ctx2d.lineTo(w * 0.87, h * 0.36);
            ctx2d.lineTo(w * 0.94, h * 0.28);
            ctx2d.stroke();
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('btc_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 9. Optional Orbiting Blockchain Ledger Rings (0, 1, or 2)
    if (orbitCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coinCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Group = new THREE.Group();
        ring1Group.rotation.set(0.42, 0, 0.24);
        ring1Pivot.add(ring1Group);

        const ring1Mesh = makeMesh('btc_orbit_ring_1', new THREE.TorusGeometry(L.rRing1, 0.015 * S, 8, 32), matTrim);
        ring1Mesh.userData.allowFloat = true;
        ring1Group.add(ring1Mesh);

        const orbGeo1 = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const node = makeMesh(`btc_orbit_node_1_${idx}`, orbGeo1, matGlow, false);
            node.position.set(sgn * L.rRing1, 0, 0);
            node.userData.allowFloat = true;
            ring1Group.add(node);
        }
        orbGeo1.dispose();
    }

    if (orbitCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coinCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Group = new THREE.Group();
        ring2Group.rotation.set(-0.38, 0, -0.32);
        ring2Pivot.add(ring2Group);

        const ring2Mesh = makeMesh('btc_orbit_ring_2', new THREE.TorusGeometry(L.rRing2, 0.012 * S, 8, 32), matGold);
        ring2Mesh.userData.allowFloat = true;
        ring2Group.add(ring2Mesh);

        const orbGeo2 = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const node = makeMesh(`btc_orbit_node_2_${idx}`, orbGeo2, matGlow, false);
            node.position.set(0, sgn * L.rRing2, 0);
            node.userData.allowFloat = true;
            ring2Group.add(node);
        }
        orbGeo2.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.coinCenterY + L.rCoin + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_bitcoin_coin_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}