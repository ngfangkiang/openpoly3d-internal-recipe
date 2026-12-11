// Asset: gold_coin_disc_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'gold_coin_disc_icon',
    name: 'Gold Coin Disc Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'currency_badge'],
    sceneTags: ['ui', 'icon', 'coin', 'gold', 'currency', 'fintech', 'reward', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'rose_copper', 'platinum_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        emblemStyle: { type: 'select', group: 'structure', default: 'star', options: ['star', 'crown', 'gem'] },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Gold Star Coin',
            values: { colorway: 'royal_gold', accentColor: '', extrudeDepth: 0.18, emblemStyle: 'star', hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Platinum Token',
            values: { colorway: 'platinum_mint', accentColor: '', extrudeDepth: 0.14, emblemStyle: 'gem', hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Imperial Crown Coin',
            values: { colorway: 'royal_gold', accentColor: '', extrudeDepth: 0.24, emblemStyle: 'crown', hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Luminous Night Jackpot',
            values: { colorway: 'royal_gold', accentColor: '#FF9E2C', extrudeDepth: 0.20, emblemStyle: 'star', hasOrbitRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Rose Copper Crest',
            values: { colorway: 'rose_copper', accentColor: '#FF3B6B', extrudeDepth: 0.22, emblemStyle: 'crown', hasOrbitRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['emerald_gem_badge_icon', 'golden_trophy_cup_icon', 'digital_wallet_card_icon', 'treasure_chest_ui_icon'],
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

    const colorway = pick(options.colorway, ['royal_gold', 'rose_copper', 'platinum_mint'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.24, 0.18);
    const emblemStyle = pick(options.emblemStyle, ['star', 'crown', 'gem'], 'star');
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, emblemStyle, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        royal_gold: { gold: '#E8B84B', field: '#C9922A', hardware: '#5A4634', plinth: '#232730', glow: '#FF9E2C' },
        rose_copper: { gold: '#E08E6D', field: '#B86649', hardware: '#4C3536', plinth: '#2A2227', glow: '#FF3B6B' },
        platinum_mint: { gold: '#C9D9E6', field: '#8EA8B8', hardware: '#455463', plinth: '#202B30', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.70 * S,
        plinthH: 0.15 * S,
        plinthD: 0.52 * S,
        rCoin: 0.39 * S,
        rInner: 0.305 * S,
        coinThick: extrudeDepth * S,
        halfT: extrudeDepth * 0.5 * S,
        coinY: (0.15 + 0.14 + 0.39) * S,
        rOrbit: 0.49 * S
    });

    const matGold = makeMat('mat_coin_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.55
    });
    const matField = makeMat('mat_coin_field', 'secondary_trim', {
        color: pal.field, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.72
    });
    const matHardware = makeMat('mat_coin_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_coin_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_coin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coin_gold) matByName.mat_coin_gold.color.set(p.gold);
        if (matByName.mat_coin_field) matByName.mat_coin_field.color.set(p.field);
        if (matByName.mat_coin_hardware) matByName.mat_coin_hardware.color.set(p.hardware);
        if (matByName.mat_coin_plinth) matByName.mat_coin_plinth.color.set(p.plinth);
        if (matByName.mat_coin_glow) {
            matByName.mat_coin_glow.color.set(g);
            setDayEmissive(matByName.mat_coin_glow, g, 0.32);
            setNightEmissive(matByName.mat_coin_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('coin_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTrim = makeMesh('coin_plinth_top_trim', makeRoundedBox(L.plinthW * 0.84, 0.026 * S, L.plinthD * 0.82, 0.012 * S, 2, roleProfile.smoothness), matHardware);
    plinthTrim.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthTrim);

    const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`coin_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
            foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('coin_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6), matHardware));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_coin_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121620';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GOLD COIN', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('1000 CREDITS', w * 0.5, h * 0.72, w - 56);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('coin_plaque_face', plaqueHousing, matPlaqueDecal, [0.29 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cradleStem = markNamedPart(makeMesh('coin_cradle_stem', makeRoundedBox(0.15 * S, 0.17 * S, 0.13 * S, 0.024 * S, 2, roleProfile.smoothness), matHardware));
    cradleStem.position.set(0, L.plinthH + 0.08 * S, 0);
    const cradleCollar = makeMesh('coin_cradle_collar', makeRoundedBox(0.24 * S, 0.036 * S, 0.20 * S, 0.012 * S, 2, roleProfile.smoothness), matGold);
    cradleCollar.position.set(0, L.plinthH + 0.026 * S, 0);
    animGroup.add(cradleStem, cradleCollar);

    const jawGeo = makeRoundedBox(0.068 * S, 0.11 * S, L.coinThick + 0.032 * S, 0.014 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const jaw = makeMesh(`coin_cradle_jaw_${sx > 0 ? 'l' : 'r'}`, jawGeo, matHardware);
        jaw.position.set(sx * 0.095 * S, L.coinY - L.rCoin + 0.030 * S, 0);
        jaw.rotation.z = -sx * 0.28;
        animGroup.add(jaw);
    }
    jawGeo.dispose();

    const coinDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.halfT * 0.72],
        [L.rInner, -L.halfT * 0.72],
        [L.rInner + 0.024 * S, -L.halfT],
        [L.rCoin - 0.022 * S, -L.halfT],
        [L.rCoin, -L.halfT * 0.74],
        [L.rCoin, L.halfT * 0.74],
        [L.rCoin - 0.022 * S, L.halfT],
        [L.rInner + 0.024 * S, L.halfT],
        [L.rInner, L.halfT * 0.72],
        [0, L.halfT * 0.72]
    ], 28));
    const coinDisc = markNamedPart(makeMesh('coin_main_disc', coinDiscGeo, matGold));
    coinDisc.rotation.x = Math.PI * 0.5;
    coinDisc.position.set(0, L.coinY, 0);
    animGroup.add(coinDisc);
    coinDiscGeo.dispose();

    const fieldPlateGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rInner * 0.96, -0.008 * S],
        [L.rInner * 0.94, 0.008 * S],
        [0, 0.008 * S]
    ], 24);
    const fieldFront = markNamedPart(makeMesh('coin_field_front', fieldPlateGeo, matField));
    fieldFront.rotation.x = Math.PI * 0.5;
    fieldFront.position.set(0, L.coinY, L.halfT * 0.72 + 0.006 * S);
    const fieldBack = markNamedPart(makeMesh('coin_field_back', fieldPlateGeo, matField));
    fieldBack.rotation.x = Math.PI * 0.5;
    fieldBack.position.set(0, L.coinY, -(L.halfT * 0.72 + 0.006 * S));
    animGroup.add(fieldFront, fieldBack);
    fieldPlateGeo.dispose();

    const matRearMintDecal = makeCanvasDecal('mat_coin_rear_mint', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = pal.field;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r + 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('1000', cx, cy - 12, w * 0.62);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('FINE GOLD', cx, cy + 72, w * 0.58);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.46 });
    const rearDecalDiam = L.rInner * 1.72;
    mountSurfaceDecal('coin_rear_mint_decal', fieldBack, matRearMintDecal, [rearDecalDiam, rearDecalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const reedGeo = makeRoundedBox(0.018 * S, 0.022 * S, L.coinThick * 0.72, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const reed = makeMesh(`coin_edge_reed_${i + 1}`, reedGeo, matGold);
        reed.position.set(Math.cos(a) * (L.rCoin + 0.002 * S), L.coinY + Math.sin(a) * (L.rCoin + 0.002 * S), 0);
        reed.rotation.z = a;
        animGroup.add(reed);
    }
    reedGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const bead = makeMesh(`coin_front_bead_${i + 1}`, beadGeo, matGold);
        bead.position.set(Math.cos(a) * (L.rInner * 0.84), L.coinY + Math.sin(a) * (L.rInner * 0.84), L.halfT * 0.72 + 0.015 * S);
        animGroup.add(bead);
    }
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const rivet = makeMesh(`coin_back_rivet_${i + 1}`, beadGeo, matGold);
        rivet.position.set(Math.cos(a) * (L.rCoin - 0.044 * S), L.coinY + Math.sin(a) * (L.rCoin - 0.044 * S), -(L.halfT + 0.004 * S));
        animGroup.add(rivet);
    }
    beadGeo.dispose();

    const topCrest = makeMesh('coin_top_crest', makeRoundedBox(0.14 * S, 0.056 * S, L.coinThick * 0.84, 0.016 * S, 2, roleProfile.smoothness), matHardware);
    topCrest.position.set(0, L.coinY + L.rCoin + 0.010 * S, 0);
    animGroup.add(topCrest);

    const frontFaceZ = L.halfT * 0.72 + 0.014 * S;
    if (emblemStyle === 'star') {
        const starPts = [];
        for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 + Math.PI * 0.5;
            const r = (i % 2 === 0 ? 0.195 : 0.088) * S;
            starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.036 * S, 0.009 * S, {
            bevelSegments: 3, cornerRadius: 0.010 * S
        }));
        const starMesh = markNamedPart(makeMesh('coin_emblem_star', starGeo, matGold));
        starMesh.position.set(0, L.coinY, frontFaceZ + 0.014 * S);
        animGroup.add(starMesh);
        starGeo.dispose();
    } else if (emblemStyle === 'crown') {
        const crownPts = [
            [-0.16 * S, -0.10 * S],
            [0.16 * S, -0.10 * S],
            [0.18 * S, 0.09 * S],
            [0.08 * S, 0.01 * S],
            [0, 0.15 * S],
            [-0.08 * S, 0.01 * S],
            [-0.18 * S, 0.09 * S]
        ];
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.036 * S, 0.009 * S, {
            bevelSegments: 3, cornerRadius: 0.008 * S
        }));
        const crownMesh = markNamedPart(makeMesh('coin_emblem_crown', crownGeo, matGold));
        crownMesh.position.set(0, L.coinY - 0.01 * S, frontFaceZ + 0.014 * S);
        animGroup.add(crownMesh);
        crownGeo.dispose();

        const pearlGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        for (const [idx, px, py] of [[1, -0.175, 0.105], [2, 0, 0.165], [3, 0.175, 0.105]]) {
            const pearl = makeMesh(`coin_crown_pearl_${idx}`, pearlGeo, matGlow, false);
            pearl.position.set(px * S, L.coinY + py * S, frontFaceZ + 0.022 * S);
            animGroup.add(pearl);
        }
        pearlGeo.dispose();
    } else {
        const hexPts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 + Math.PI / 6;
            hexPts.push([Math.cos(a) * 0.18 * S, Math.sin(a) * 0.18 * S]);
        }
        const hexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.032 * S, 0.008 * S, {
            bevelSegments: 3, cornerRadius: 0.012 * S
        }));
        const hexFrame = markNamedPart(makeMesh('coin_emblem_hex_frame', hexGeo, matHardware));
        hexFrame.position.set(0, L.coinY, frontFaceZ + 0.012 * S);
        animGroup.add(hexFrame);
        hexGeo.dispose();

        const bracketGeo = makeRoundedBox(0.055 * S, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.4);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const br = makeMesh(`coin_emblem_bracket_${i + 1}`, bracketGeo, matGold);
            br.position.set(Math.cos(a) * 0.185 * S, L.coinY + Math.sin(a) * 0.185 * S, frontFaceZ + 0.018 * S);
            br.rotation.z = a;
            animGroup.add(br);
        }
        bracketGeo.dispose();
    }

    const rCoreGem = (emblemStyle === 'gem' ? 0.105 : 0.052) * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coinY, frontFaceZ + 0.038 * S + rCoreGem * 0.45], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCoreGem, 0)));
    corePivot.add(makeMesh('coin_core_gem', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coinY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 8, 28);
        const ringMesh = makeMesh('coin_orbit_ring', ringGeo, matGold);
        ringMesh.rotation.set(0.42, 0, 0.26);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
        for (const [idx, sx] of [[1, 1], [2, -1]]) {
            const spark = makeMesh(`coin_orbit_sparkle_${idx}`, sparkGeo, matGlow, false);
            spark.position.set(sx * L.rOrbit * Math.cos(0.26), sx * L.rOrbit * Math.sin(0.26), 0);
            ringPivot.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.coinY + L.rCoin + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_coin_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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