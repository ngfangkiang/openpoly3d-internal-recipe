// Asset: crypto_coin_disc_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// 3-layer reeded coin disc with sculpted front crypto glyph, spinning core gem, rear mint seal, optional pedestal & gyro orbit ring.

export const meta = {
    id: 'crypto_coin_disc_icon',
    name: 'Crypto Coin Disc Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'crypto', 'coin', 'fintech', 'disc', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_gold', options: ['mint_gold', 'cyber_ethereum', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.26, step: 0.02 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mint Gold Hero',
            values: { colorway: 'mint_gold', accentColor: '', extrudeDepth: 0.18, hasOrbitRing: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Standalone Slim Coin',
            values: { colorway: 'cyber_ethereum', accentColor: '', extrudeDepth: 0.12, hasOrbitRing: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sovereign Medallion',
            values: { colorway: 'mint_gold', accentColor: '', extrudeDepth: 0.26, hasOrbitRing: true, hasPedestal: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Vault Telemetry',
            values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', extrudeDepth: 0.20, hasOrbitRing: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Cyber Pedestal',
            values: { colorway: 'cyber_ethereum', accentColor: '#FF9E2C', extrudeDepth: 0.22, hasOrbitRing: false, hasPedestal: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'digital_wallet_card_icon',
        'blockchain_cube_node_icon',
        'security_shield_padlock_icon',
        'analytics_pie_chart_icon'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_gold', 'cyber_ethereum', 'obsidian_vault'], 'mint_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.12, 0.26, 0.18);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitRing, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        mint_gold: {
            rim: '#D4A24C',
            glyph: '#F3D27A',
            dish: '#262C38',
            plinth: '#1E232B',
            trim: '#E8EDF2',
            glow: '#FF9E2C'
        },
        cyber_ethereum: {
            rim: '#5B7CFA',
            glyph: '#DCE6FF',
            dish: '#1B2236',
            plinth: '#1A1F2C',
            trim: '#9CB4FF',
            glow: '#00E5FF'
        },
        obsidian_vault: {
            rim: '#B8C4D0',
            glyph: '#D4A24C',
            dish: '#191D24',
            plinth: '#14171D',
            trim: '#4A5464',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const plinthH = hasPedestal ? 0.16 * S : 0;
    const stemH = hasPedestal ? 0.16 * S : 0;
    const rCoin = 0.42 * S;
    const halfD = extrudeDepth * 0.5 * S;
    const dishDepth = Math.min(0.036 * S, halfD * 0.42);
    const coinY = hasPedestal ? (plinthH + stemH + rCoin - 0.024 * S) : rCoin;

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.54 * S,
        stemH,
        rCoin,
        rInnerRim: 0.345 * S,
        rDish: 0.325 * S,
        rOrbit: 0.54 * S,
        rCore: 0.088 * S,
        halfD,
        bevel: 0.026 * S,
        dishDepth,
        coinY,
        hasOrbitRing,
        hasPedestal
    });

    const matRim = makeMat('mat_coin_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlyph = makeMat('mat_coin_glyph', 'primary_surface', {
        color: pal.glyph, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.86, hdrClearcoat: 0.55
    });
    const matDish = makeMat('mat_coin_dish', 'secondary_trim', {
        color: pal.dish, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines'
    });
    const matPlinth = makeMat('mat_coin_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_coin_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_coin_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coin_rim) matByName.mat_coin_rim.color.set(p.rim);
        if (matByName.mat_coin_glyph) matByName.mat_coin_glyph.color.set(p.glyph);
        if (matByName.mat_coin_dish) matByName.mat_coin_dish.color.set(p.dish);
        if (matByName.mat_coin_plinth) matByName.mat_coin_plinth.color.set(p.plinth);
        if (matByName.mat_coin_trim) matByName.mat_coin_trim.color.set(p.trim);
        if (matByName.mat_coin_glow) {
            matByName.mat_coin_glow.color.set(g);
            setDayEmissive(matByName.mat_coin_glow, g, 0.38);
            setNightEmissive(matByName.mat_coin_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Double-Sided Sculpted Coin Disc ----
    const rimProfile = [
        [0, -L.halfD + L.dishDepth],
        [L.rDish, -L.halfD + L.dishDepth],
        [L.rInnerRim, -L.halfD],
        [L.rCoin - L.bevel, -L.halfD],
        [L.rCoin, -L.halfD + L.bevel],
        [L.rCoin, L.halfD - L.bevel],
        [L.rCoin - L.bevel, L.halfD],
        [L.rInnerRim, L.halfD],
        [L.rDish, L.halfD - L.dishDepth],
        [0, L.halfD - L.dishDepth]
    ];
    const coinRimGeo = makeLatheProfile(rimProfile, 36, null, 38);
    const coinRim = markNamedPart(makeMesh('coin_rim_outer', coinRimGeo, matRim));
    coinRim.rotation.x = Math.PI * 0.5;
    coinRim.position.set(0, L.coinY, 0);
    animGroup.add(coinRim);

    const dishThick = 0.016 * S;
    const dishProfile = [
        [0, -dishThick * 0.5],
        [L.rDish - 0.008 * S, -dishThick * 0.5],
        [L.rDish - 0.004 * S, dishThick * 0.5],
        [0, dishThick * 0.5]
    ];
    const dishGeo = makeLatheProfile(dishProfile, 32, null, 35);
    const coinDishFront = markNamedPart(makeMesh('coin_dish_front', dishGeo, matDish));
    coinDishFront.rotation.x = Math.PI * 0.5;
    coinDishFront.position.set(0, L.coinY, L.halfD - L.dishDepth + dishThick * 0.35);

    const coinDishBack = markNamedPart(makeMesh('coin_dish_back', dishGeo, matDish));
    coinDishBack.rotation.x = -Math.PI * 0.5;
    coinDishBack.position.set(0, L.coinY, -L.halfD + L.dishDepth - dishThick * 0.35);
    animGroup.add(coinDishFront, coinDishBack);
    dishGeo.dispose();

    // ---- 2. Chunky Reeded Perimeter Knurling & Rim Studs ----
    const reedCount = 12;
    const reedGeo = makeRoundedBox(0.028 * S, 0.056 * S, (L.halfD * 2) * 0.68, 0.008 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < reedCount; i++) {
        const ang = (i / reedCount) * Math.PI * 2;
        const reed = makeMesh(`coin_reed_${i}`, reedGeo, matTrim);
        reed.position.set(
            Math.cos(ang) * (L.rCoin - 0.004 * S),
            L.coinY + Math.sin(ang) * (L.rCoin - 0.004 * S),
            0
        );
        reed.rotation.z = ang;
        animGroup.add(reed);
    }
    reedGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
    const rStud = (L.rInnerRim + L.rCoin - L.bevel) * 0.5;
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const stud = makeMesh(`coin_stud_${i}`, studGeo, matGlyph);
        stud.position.set(
            Math.cos(ang) * rStud,
            L.coinY + Math.sin(ang) * rStud,
            L.halfD - 0.002 * S
        );
        animGroup.add(stud);
    }
    studGeo.dispose();

    // ---- 3. Sculpted 3D Front Crypto Emblem + Spinning Core Gem ----
    const frontDishZ = L.halfD - L.dishDepth + dishThick * 0.85;
    const upperChevronPts = [
        [0, 0.22 * S],
        [0.145 * S, 0.04 * S],
        [0.082 * S, 0.04 * S],
        [0, 0.135 * S],
        [-0.082 * S, 0.04 * S],
        [-0.145 * S, 0.04 * S]
    ];
    const upperChevronGeo = makeBeveledExtrude(upperChevronPts, 0.042 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.16
    });
    const glyphUpper = markNamedPart(makeMesh('coin_glyph_upper', upperChevronGeo, matGlyph));
    glyphUpper.position.set(0, L.coinY + 0.012 * S, frontDishZ + 0.012 * S);

    const lowerChevronPts = [
        [0, -0.22 * S],
        [-0.145 * S, -0.04 * S],
        [-0.082 * S, -0.04 * S],
        [0, -0.135 * S],
        [0.082 * S, -0.04 * S],
        [0.145 * S, -0.04 * S]
    ];
    const lowerChevronGeo = makeBeveledExtrude(lowerChevronPts, 0.042 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.16
    });
    const glyphLower = markNamedPart(makeMesh('coin_glyph_lower', lowerChevronGeo, matGlyph));
    glyphLower.position.set(0, L.coinY - 0.012 * S, frontDishZ + 0.012 * S);

    const barGeo = makeRoundedBox(0.032 * S, 0.12 * S, 0.038 * S, 0.008 * S, 2, roleProfile.smoothness);
    const glyphBarL = makeMesh('coin_glyph_bar_l', barGeo, matTrim);
    glyphBarL.position.set(-0.185 * S, L.coinY, frontDishZ + 0.010 * S);
    const glyphBarR = makeMesh('coin_glyph_bar_r', barGeo, matTrim);
    glyphBarR.position.set(0.185 * S, L.coinY, frontDishZ + 0.010 * S);
    animGroup.add(glyphUpper, glyphLower, glyphBarL, glyphBarR);
    barGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coinY, frontDishZ + 0.032 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('coin_core_gem', coreGemGeo, matGlow, false));

    // ---- 4. Back-3/4 Polish: Rear Mint Seal Decal + Flank Heat Fins ----
    const matRearSeal = makeCanvasDecal('mat_coin_rear_seal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#151A24';
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = pal.rim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * h * 0.38);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * h * 0.42);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHAIN', cx, cy - 34, w * 0.58);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.fillText('BLOCK 01', cx, cy + 34, w * 0.58);
    }, {
        size: 512,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const rearDecalDia = (L.rDish * 2) * 0.78;
    mountSurfaceDecal('coin_rear_decal', coinDishBack, matRearSeal, [rearDecalDia, rearDecalDia], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const rearFinGeo = makeRoundedBox(0.032 * S, 0.24 * S, 0.028 * S, 0.008 * S, 2, roleProfile.smoothness);
    const rearFinZ = -L.halfD + 0.004 * S;
    const rearFinL = makeMesh('coin_rear_fin_l', rearFinGeo, matTrim);
    rearFinL.position.set(-L.rInnerRim - 0.014 * S, L.coinY, rearFinZ);
    const rearFinR = makeMesh('coin_rear_fin_r', rearFinGeo, matTrim);
    rearFinR.position.set(L.rInnerRim + 0.014 * S, L.coinY, rearFinZ);
    animGroup.add(rearFinL, rearFinR);
    rearFinGeo.dispose();

    // ---- 5. Optional Sculpted Pedestal & Telemetry Spec Plaque ----
    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.034 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRim);
                foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.096 * S, 0.044 * S, 0.012 * S, 2, 2.6), matRim));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_coin_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CRYPTO COIN', 36, h * 0.38, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.fillText('TOKEN // V1.0', 36, h * 0.72, w - 72);
        }, {
            width: 512,
            height: 160,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.30,
            nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.28 * S, 0.070 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const stem = makeMesh('showcase_stem', makeRoundedBox(0.14 * S, L.stemH + 0.04 * S, 0.14 * S, 0.024 * S, 2, 2.5), matRim);
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        const collarGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.20 * S, 0.012 * S, 2, roleProfile.smoothness);
        const stemCollarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matTrim);
        stemCollarBot.position.set(0, L.plinthH + 0.014 * S, 0);
        const stemCollarTop = makeMesh('showcase_stem_collar_top', collarGeo, matTrim);
        stemCollarTop.position.set(0, L.plinthH + L.stemH - 0.012 * S, 0);
        animGroup.add(stem, stemCollarBot, stemCollarTop);
        collarGeo.dispose();
    }

    // ---- 6. Optional Gyro Orbit Ring & Telemetry Nodes ----
    if (L.hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coinY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringGroup = new THREE.Group();
        ringGroup.name = 'showcase_orbit_tilt';
        ringGroup.rotation.set(0.48, 0, 0.28);
        ringPivot.add(ringGroup);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.020 * S, 8, 32);
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matTrim);
        ringMesh.userData.allowFloat = true;
        ringGroup.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
        for (let i = 0; i < 2; i++) {
            const ang = i * Math.PI;
            const orbNode = makeMesh(`showcase_orbit_node_${i}`, nodeGeo, matGlow, false);
            orbNode.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            orbNode.userData.allowFloat = true;
            ringGroup.add(orbNode);
        }
        nodeGeo.dispose();
    }

    // ---- 7. Sockets, Colliders & Finalize ----
    addSocket('label_anchor', animGroup, [0, L.coinY + L.rCoin + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_crypto_coin_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}