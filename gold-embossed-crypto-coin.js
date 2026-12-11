// Asset: gold_embossed_crypto_coin | Pack: fintech_business | OpenPoly3D V1.0 Recipe
// Gold embossed crypto bullion coin on a museum plinth with dual-sided relief and gyroscopic telemetry rings.
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'gold_embossed_crypto_coin',
    name: 'Gold Embossed Crypto Coin',
    pack: 'fintech_business',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'fintech_hero'],
    sceneTags: ['crypto', 'coin', 'gold', 'bullion', 'fintech', 'blockchain', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sovereign_gold', options: ['sovereign_gold', 'obsidian_mint', 'rose_bullion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.24, step: 0.02 },
        orbitCount: { type: 'integer', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasCradleClaws: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sovereign Gold Bullion',
            values: { colorway: 'sovereign_gold', accentColor: '', extrudeDepth: 0.16, orbitCount: 2, hasCradleClaws: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Obsidian Token',
            values: { colorway: 'obsidian_mint', accentColor: '', extrudeDepth: 0.12, orbitCount: 0, hasCradleClaws: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Reserve Bullion',
            values: { colorway: 'sovereign_gold', accentColor: '#FF9E2C', extrudeDepth: 0.24, orbitCount: 2, hasCradleClaws: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Ledger Pulse',
            values: { colorway: 'obsidian_mint', accentColor: '#00E5FF', extrudeDepth: 0.18, orbitCount: 2, hasCradleClaws: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rose Gold Single Orbit',
            values: { colorway: 'rose_bullion', accentColor: '#FF3B6B', extrudeDepth: 0.20, orbitCount: 1, hasCradleClaws: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['hardware_crypto_vault', 'holographic_stock_ticker', 'gilded_bullion_bar_stack', 'biometric_fintech_card_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sovereign_gold', 'obsidian_mint', 'rose_bullion'], 'sovereign_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.12, 0.24, 0.16);
    const orbitCount = clampInt(options.orbitCount, 0, 2, 2);
    const hasCradleClaws = options.hasCradleClaws !== undefined ? Boolean(options.hasCradleClaws) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, orbitCount, hasCradleClaws, nightMode, scale: S });

    const PALETTES = {
        sovereign_gold: {
            gold: '#E5B84B', emboss: '#F6D87E', field: '#9E7426',
            plinth: '#232832', velvet: '#1A2233', glow: '#FF9E2C'
        },
        obsidian_mint: {
            gold: '#D4A24C', emboss: '#ECC973', field: '#1E2631',
            plinth: '#1C212B', velvet: '#162826', glow: '#00E5FF'
        },
        rose_bullion: {
            gold: '#D98E7A', emboss: '#F2B8A4', field: '#7D484A',
            plinth: '#2A2226', velvet: '#2E1B24', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sovereign_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        collarH: 0.032 * S,
        velvetH: 0.022 * S,
        stemH: 0.15 * S,
        rCoin: 0.42 * S,
        rField: 0.325 * S,
        coinD: extrudeDepth * S,
        coinHalfD: extrudeDepth * 0.5 * S,
        coinCenterY: (0.15 + 0.032 + 0.145 + 0.42) * S,
        rOrbit1: 0.54 * S,
        rOrbit2: 0.63 * S,
        orbitCount,
        hasCradleClaws
    });

    const matGold = makeMat('mat_coin_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94, hdrClearcoat: 0.32, microKind: 'metal'
    });
    const matEmboss = makeMat('mat_coin_emboss', 'primary_surface', {
        color: pal.emboss, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.22
    });
    const matField = makeMat('mat_coin_field', 'secondary_trim', {
        color: pal.field, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.85, microKind: 'metal'
    });
    const matPlinth = makeMat('mat_plinth_base', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_glass_orbit', 'glass_clear', {
        color: '#B8E8FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_emissive_circuit', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sovereign_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coin_gold) matByName.mat_coin_gold.color.set(p.gold);
        if (matByName.mat_coin_emboss) matByName.mat_coin_emboss.color.set(p.emboss);
        if (matByName.mat_coin_field) matByName.mat_coin_field.color.set(p.field);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_emissive_circuit) {
            matByName.mat_emissive_circuit.color.set(g);
            setDayEmissive(matByName.mat_emissive_circuit, g, 0.32);
            setNightEmissive(matByName.mat_emissive_circuit, g, 1.55);
        }
    });

    // ---- 1. Stepped Display Plinth & Plaques ----
    const plinthBase = markNamedPart(makeMesh(
        'showcase_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGold);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthCollar = markNamedPart(makeMesh(
        'showcase_plinth_collar',
        makeRoundedBox(L.plinthW - 0.07 * S, L.collarH, L.plinthD - 0.07 * S, 0.016 * S, 2, 2.55),
        matGold
    ));
    plinthCollar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthCollar);

    const plinthVelvet = makeMesh(
        'showcase_plinth_velvet',
        makeRoundedBox(L.plinthW - 0.15 * S, L.velvetH, L.plinthD - 0.15 * S, 0.010 * S, 2, 2.5),
        matVelvet
    );
    plinthVelvet.position.set(0, L.plinthH + L.collarH + L.velvetH * 0.5 - 0.014 * S, 0);
    animGroup.add(plinthVelvet);

    const plaqueBezel = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.35 * S, 0.092 * S, 0.040 * S, 0.011 * S, 2, 2.55),
        matGold
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_coin_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10141D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5B84B';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F6D87E';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AU 999.9 CRYPTO', w * 0.5, h * 0.48, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('GENESIS LEDGER · FINE GOLD', w * 0.5, h * 0.80, w - 64);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaqueDecal, [0.30 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearSerialPlate = makeMesh(
        'showcase_rear_serial_plate',
        makeRoundedBox(0.28 * S, 0.072 * S, 0.030 * S, 0.008 * S, 2, 2.5),
        matGold
    );
    mountOnBounds(rearSerialPlate, plinthBase, '-z', 0.010 * S, [0, 0, 0], animGroup);

    const stemProfile = [
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.022 * S],
        [0.105 * S, 0.045 * S],
        [0.078 * S, 0.115 * S],
        [0.115 * S, 0.155 * S],
        [0.095 * S, 0.175 * S],
        [0, 0.175 * S]
    ];
    const stemBaseY = L.plinthH + L.collarH + L.velvetH - 0.022 * S;
    const pedestalStem = markNamedPart(makeMesh(
        'showcase_pedestal_stem',
        makeLatheProfile(stemProfile, 24),
        matGold
    ));
    pedestalStem.position.set(0, stemBaseY, 0);
    animGroup.add(pedestalStem);

    if (L.hasCradleClaws) {
        const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matEmboss);
                rivet.position.set(sx * (L.plinthW * 0.36), L.plinthH + L.collarH - 0.006 * S, sz * (L.plinthD * 0.34));
                animGroup.add(rivet);
            }
            const clawPts = [
                [sx * 0.06 * S, stemBaseY + 0.14 * S, 0],
                [sx * 0.22 * S, stemBaseY + 0.18 * S, 0],
                [sx * 0.36 * S, L.coinCenterY - 0.25 * S, 0],
                [sx * (L.rCoin + 0.018 * S), L.coinCenterY - 0.08 * S, 0]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.024 * S, 0.020 * S, 0.016 * S, 0.012 * S], 14, 8, {
                profile: 'strap', aspect: 1.5, widthHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(`cradle_claw_${sx > 0 ? 'l' : 'r'}`, clawGeo, matGold));

            const clawCap = makeMesh(`cradle_claw_tip_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.056 * S, L.coinD * 0.85, 0.008 * S, 2, 2.4), matEmboss);
            clawCap.position.set(sx * (L.rCoin + 0.016 * S), L.coinCenterY - 0.075 * S, 0);
            animGroup.add(clawCap);
        }
        rivetGeo.dispose();
    }

    // ---- 2. Hero Gold Embossed Coin (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coinCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: L.hasCradleClaws ? 0 : 0.012 * S, bobHz: 0.7 }
    }));

    const fieldZ = L.coinHalfD * 0.66;
    const coinProfile = [
        [0, -fieldZ],
        [L.rField, -fieldZ],
        [L.rField + 0.028 * S, -L.coinHalfD],
        [L.rCoin - 0.020 * S, -L.coinHalfD],
        [L.rCoin, -L.coinHalfD * 0.72],
        [L.rCoin, L.coinHalfD * 0.72],
        [L.rCoin - 0.020 * S, L.coinHalfD],
        [L.rField + 0.028 * S, L.coinHalfD],
        [L.rField, fieldZ],
        [0, fieldZ]
    ];
    const coinBody = markNamedPart(makeMesh('coin_body_disc', makeLatheProfile(coinProfile, 36), matGold));
    coinBody.rotation.x = Math.PI * 0.5;
    corePivot.add(coinBody);

    const reedPts = makeCogPoints(36, L.rCoin + 0.010 * S, L.rCoin - 0.012 * S, 0.52);
    const reedRim = markNamedPart(makeMesh(
        'coin_milled_rim',
        makeBeveledExtrude(reedPts, L.coinD * 0.64, 0.006 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true }),
        matEmboss
    ));
    corePivot.add(reedRim);

    const fieldDiscGeo = new THREE.CylinderGeometry(L.rField - 0.004 * S, L.rField - 0.004 * S, 0.014 * S, 32);
    fieldDiscGeo.rotateX(Math.PI * 0.5);
    const frontField = markNamedPart(makeMesh('coin_front_field', fieldDiscGeo, matField));
    frontField.position.set(0, 0, fieldZ + 0.003 * S);
    const rearField = markNamedPart(makeMesh('coin_rear_field', fieldDiscGeo, matField));
    rearField.position.set(0, 0, -(fieldZ + 0.003 * S));
    corePivot.add(frontField, rearField);
    fieldDiscGeo.dispose();

    const matFrontDecal = makeCanvasDecal('mat_coin_front_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(246, 216, 126, 0.85)';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = 'rgba(246, 216, 126, 0.45)';
        ctx2d.lineWidth = 3;
        ctx2d.setLineDash([12, 10]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const r0 = w * 0.405;
            const r1 = w * 0.435;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#F6D87E';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('999.9 FINE GOLD', cx, h * 0.16, w * 0.56);
        ctx2d.fillText('DIGITAL RESERVE', cx, h * 0.89, w * 0.56);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.45 });

    const decalDia = (L.rField - 0.004 * S) * 1.82;
    mountSurfaceDecal('coin_front_guilloche', frontField, matFrontDecal, [decalDia, decalDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
    });

    const matRearDecal = makeCanvasDecal('mat_coin_rear_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(246, 216, 126, 0.80)';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F6D87E';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BLOCKCHAIN VERIFIED', cx, h * 0.17, w * 0.58);
        ctx2d.fillText('HASH 0x9F8E...A7', cx, h * 0.88, w * 0.58);
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('coin_rear_ledger', rearField, matRearDecal, [decalDia, decalDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
    });

    // ---- 3. Front 3D Embossed Crypto Monogram & Cardinal Accents ----
    const reliefZ = fieldZ + 0.022 * S;
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([Math.cos(a) * L.rField * 0.78, Math.sin(a) * L.rField * 0.78]);
    }
    const hexHole = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        hexHole.push([Math.cos(a) * L.rField * 0.68, Math.sin(a) * L.rField * 0.68]);
    }
    const frontHexFrame = markNamedPart(makeMesh(
        'coin_front_hex_frame',
        makeBeveledExtrude(hexPts, 0.024 * S, 0.005 * S, { axis: 'z', holes: [hexHole], bevelSegments: 2, smoothBevel: true }),
        matEmboss
    ));
    frontHexFrame.position.set(0, 0, reliefZ - 0.004 * S);
    corePivot.add(frontHexFrame);

    const pipGeo = new THREE.OctahedronGeometry(0.015 * S, 0);
    const pipGeoFaceted = bakeConvexEdgeHighlight(makeFaceted(pipGeo));
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const pip = makeMesh(`coin_front_hex_pip_${i}`, pipGeoFaceted, matGlow, false);
        pip.position.set(Math.cos(a) * L.rField * 0.73, Math.sin(a) * L.rField * 0.73, reliefZ + 0.012 * S);
        corePivot.add(pip);
    }

    const monogramGroup = new THREE.Group();
    monogramGroup.name = 'coin_embossed_monogram';
    monogramGroup.position.set(0, 0, reliefZ + 0.006 * S);
    monogramGroup.rotation.z = -0.14;
    corePivot.add(monogramGroup);

    const spineMesh = markNamedPart(makeMesh(
        'coin_emboss_spine',
        makeRoundedBox(0.036 * S, 0.24 * S, 0.036 * S, 0.009 * S, 2, 2.5),
        matEmboss
    ));
    spineMesh.position.set(-0.055 * S, 0, 0);
    monogramGroup.add(spineMesh);

    const hashBarGeo = makeRoundedBox(0.026 * S, 0.32 * S, 0.030 * S, 0.007 * S, 2, 2.5);
    const hashBarL = makeMesh('coin_emboss_hash_l', hashBarGeo, matGold);
    hashBarL.position.set(-0.024 * S, 0, -0.002 * S);
    const hashBarR = makeMesh('coin_emboss_hash_r', hashBarGeo, matGold);
    hashBarR.position.set(0.026 * S, 0, -0.002 * S);
    monogramGroup.add(hashBarL, hashBarR);
    hashBarGeo.dispose();

    const upperLoopPts = [
        [-0.055 * S, 0.105 * S, 0],
        [0.035 * S, 0.105 * S, 0],
        [0.088 * S, 0.075 * S, 0],
        [0.085 * S, 0.028 * S, 0],
        [0.030 * S, 0.005 * S, 0],
        [-0.055 * S, 0.005 * S, 0]
    ];
    const upperLoop = markNamedPart(makeMesh(
        'coin_emboss_loop_upper',
        makeTaperedTube(upperLoopPts, 0.019 * S, 18, 10, { profile: 'd_trim', aspect: 1.15, widthHint: [0, 0, 1] }),
        matEmboss
    ));
    const lowerLoopPts = [
        [-0.055 * S, 0.005 * S, 0],
        [0.042 * S, 0.005 * S, 0],
        [0.102 * S, -0.030 * S, 0],
        [0.098 * S, -0.082 * S, 0],
        [0.038 * S, -0.108 * S, 0],
        [-0.055 * S, -0.108 * S, 0]
    ];
    const lowerLoop = markNamedPart(makeMesh(
        'coin_emboss_loop_lower',
        makeTaperedTube(lowerLoopPts, 0.020 * S, 18, 10, { profile: 'd_trim', aspect: 1.15, widthHint: [0, 0, 1] }),
        matEmboss
    ));
    monogramGroup.add(upperLoop, lowerLoop);

    const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const star = makeMesh(`coin_front_star_${i}`, starGeo, matEmboss);
        star.position.set(Math.cos(a) * L.rField * 0.88, Math.sin(a) * L.rField * 0.88, reliefZ);
        star.scale.set(1, 1, 0.55);
        corePivot.add(star);
    }

    // ---- 4. Rear 3D Blockchain Circuit Relief (Back 3/4 Polish) ----
    const rearReliefZ = -(fieldZ + 0.020 * S);
    const rearHexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        rearHexPts.push([Math.cos(a) * 0.115 * S, Math.sin(a) * 0.115 * S]);
    }
    const rearCore = markNamedPart(makeMesh(
        'coin_rear_hex_core',
        makeBeveledExtrude(rearHexPts, 0.028 * S, 0.006 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true }),
        matEmboss
    ));
    rearCore.position.set(0, 0, rearReliefZ);
    corePivot.add(rearCore);

    const rearGem = makeMesh(
        'coin_rear_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0))),
        matGlow,
        false
    );
    rearGem.position.set(0, 0, rearReliefZ - 0.016 * S);
    rearGem.scale.set(1, 1, 0.55);
    corePivot.add(rearGem);

    const traceGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    const nodeGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.022 * S, 10);
    nodeGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const trace = makeMesh(`coin_rear_trace_${i}`, traceGeo, matGold);
        trace.position.set(Math.cos(a) * 0.175 * S, Math.sin(a) * 0.175 * S, rearReliefZ + 0.003 * S);
        trace.rotation.z = a;
        const node = makeMesh(`coin_rear_node_${i}`, nodeGeo, matEmboss);
        node.position.set(Math.cos(a) * 0.235 * S, Math.sin(a) * 0.235 * S, rearReliefZ);
        corePivot.add(trace, node);
    }
    traceGeo.dispose();
    nodeGeo.dispose();

    // ---- 5. Gyroscopic Orbital Telemetry Rings ----
    if (L.orbitCount >= 1) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coinCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Group = new THREE.Group();
        ring1Group.name = 'orbit_ring_1_tilt';
        ring1Group.rotation.set(0.40, 0, 0.24);
        ring1Pivot.add(ring1Group);

        const ring1Geo = new THREE.TorusGeometry(L.rOrbit1, 0.015 * S, 10, 36);
        ring1Group.add(makeMesh('showcase_orbit_ring_1', ring1Geo, matGold));
        ring1Geo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
        const collarGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.044 * S, 10);
        for (const sgn of [-1, 1]) {
            const bead = makeMesh(`orbit_1_bead_${sgn > 0 ? 'l' : 'r'}`, beadGeo, matGlow, false);
            bead.position.set(sgn * L.rOrbit1, 0, 0);
            const collar = makeMesh(`orbit_1_collar_${sgn > 0 ? 't' : 'b'}`, collarGeo, matEmboss);
            collar.position.set(0, sgn * L.rOrbit1, 0);
            collar.rotation.z = Math.PI * 0.5;
            ring1Group.add(bead, collar);
        }
        collarGeo.dispose();
    }

    if (L.orbitCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coinCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Group = new THREE.Group();
        ring2Group.name = 'orbit_ring_2_tilt';
        ring2Group.rotation.set(-0.44, 0.22, -0.32);
        ring2Pivot.add(ring2Group);

        const ring2Geo = new THREE.TorusGeometry(L.rOrbit2, 0.011 * S, 10, 36);
        ring2Group.add(makeMesh('showcase_orbit_ring_2', ring2Geo, matGlass, false));
        ring2Geo.dispose();

        const satGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const sat = makeMesh(`orbit_2_node_${i}`, satGeo, matGlow, false);
            sat.position.set(Math.cos(a) * L.rOrbit2, Math.sin(a) * L.rOrbit2, 0);
            ring2Group.add(sat);
        }
    }

    // ---- 6. Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.coinCenterY + L.rCoin + 0.18 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider(plinthBase, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(corePivot, { name: 'col_coin_hero', type: 'box', parentNode: corePivot, layer: 'prop' });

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