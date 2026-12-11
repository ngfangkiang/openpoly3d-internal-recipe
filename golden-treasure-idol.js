// Asset: golden_treasure_idol | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi sun-temple relic
// Knobs: finish, accentColor, idolHeight, hasSunburstCrown, hasHaloRing, nightMode, scale

export const meta = {
    id: 'golden_treasure_idol',
    name: 'Golden Treasure Idol',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_relic', 'quest_artifact'],
    sceneTags: ['idol', 'treasure', 'gold', 'relic', 'loot', 'pickup', 'temple', 'ancient', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'sun_gold', options: ['sun_gold', 'aged_bronze', 'jade_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        idolHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasSunburstCrown: { type: 'boolean', group: 'structure', default: true },
        hasHaloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sun Temple Gold',
            values: { finish: 'sun_gold', accentColor: '', idolHeight: 1.0, hasSunburstCrown: true, hasHaloRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Totem',
            values: { finish: 'aged_bronze', accentColor: '', idolHeight: 0.85, hasSunburstCrown: false, hasHaloRing: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Sovereign Idol',
            values: { finish: 'sun_gold', accentColor: '#FF3B6B', idolHeight: 1.18, hasSunburstCrown: true, hasHaloRing: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Awakened Relic',
            values: { finish: 'jade_gilded', accentColor: '#00E5FF', idolHeight: 1.05, hasSunburstCrown: true, hasHaloRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crowned Bronze Effigy',
            values: { finish: 'aged_bronze', accentColor: '#FF9E2C', idolHeight: 0.95, hasSunburstCrown: true, hasHaloRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_chalice_relic', 'ancient_jade_scarab', 'ornate_treasure_coffer', 'sun_temple_coin_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['sun_gold', 'aged_bronze', 'jade_gilded'], 'sun_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const idolHeight = clamp(options.idolHeight, 0.85, 1.20, 1.0);
    const hasSunburstCrown = options.hasSunburstCrown !== undefined ? Boolean(options.hasSunburstCrown) : true;
    const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, idolHeight, hasSunburstCrown, hasHaloRing, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity: 'legendary'
    });

    const PALETTES = {
        sun_gold: {
            gold: '#E5B23A',
            goldDark: '#B87E1E',
            hardware: '#F2CA5C',
            stone: '#3D424B',
            gem: '#18C964'
        },
        aged_bronze: {
            gold: '#B8844A',
            goldDark: '#7E5429',
            hardware: '#D4A24C',
            stone: '#4B4642',
            gem: '#FF3B6B'
        },
        jade_gilded: {
            gold: '#D9A73E',
            goldDark: '#2E7A56',
            hardware: '#ECC45A',
            stone: '#2B3E3B',
            gem: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.sun_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const H = S * idolHeight;
    const L = strictLayout({
        S,
        H,
        plinthW: 0.235 * S,
        plinthD: 0.215 * S,
        plinthH1: 0.042 * S,
        plinthH2: 0.028 * S,
        plinthTopY: 0.070 * S,
        rBelly: 0.082 * S,
        torsoH: 0.145 * H,
        rNeck: 0.048 * S,
        neckH: 0.026 * H,
        headW: 0.148 * S,
        headH: 0.142 * H,
        headD: 0.118 * S,
        headY: 0.070 * S + 0.145 * H + 0.018 * H + 0.071 * H,
        rEar: 0.028 * S,
        rEyeGem: 0.017 * S,
        rHeartGem: 0.024 * S,
        rMedallion: 0.036 * S,
        rHalo: 0.132 * S,
        plaqueW: 0.118 * S,
        plaqueH: 0.032 * S,
        totalH: 0.070 * S + 0.145 * H + 0.160 * H + (hasSunburstCrown ? 0.095 * H : 0.028 * H)
    });

    const matGold = makeMat('mat_idol_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        aoMode: 'warm', weathering: 'subtle'
    });
    const matGoldDark = makeMat('mat_idol_gold_dark', 'secondary_trim', {
        color: pal.goldDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        aoMode: 'warm', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_idol_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoMode: 'warm'
    });
    const matStone = makeMat('mat_idol_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matGem = makeMat('mat_idol_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_idol_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2810';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8BC4A';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2CA5C';
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.beginPath();
        ctx.arc(cx, cy, h * 0.24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, h * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2CA5C';
        ctx.lineWidth = 5;
        for (const sx of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sx * w * 0.16, cy - h * 0.20);
            ctx.lineTo(cx + sx * w * 0.34, cy - h * 0.20);
            ctx.lineTo(cx + sx * w * 0.34, cy + h * 0.20);
            ctx.lineTo(cx + sx * w * 0.22, cy + h * 0.20);
            ctx.stroke();
        }
    }, {
        width: 256, height: 128, roughness: 0.36, metalness: 0.42,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    const matBackDecal = makeCanvasDecal('mat_idol_back_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: '#4A3114',
            primaryColor: '#E8BC4A',
            accentColor: gemHex,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.44 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.sun_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_idol_gold) matByName.mat_idol_gold.color.set(p.gold);
        if (matByName.mat_idol_gold_dark) matByName.mat_idol_gold_dark.color.set(p.goldDark);
        if (matByName.mat_idol_hardware) matByName.mat_idol_hardware.color.set(p.hardware);
        if (matByName.mat_idol_stone) matByName.mat_idol_stone.color.set(p.stone);
        if (matByName.mat_idol_gem) {
            matByName.mat_idol_gem.color.set(g);
            setDayEmissive(matByName.mat_idol_gem, g, 0.32);
            setNightEmissive(matByName.mat_idol_gem, g, 1.45);
        }
        if (matByName.mat_idol_plaque_decal) {
            setDayEmissive(matByName.mat_idol_plaque_decal, g, 0.08);
            setNightEmissive(matByName.mat_idol_plaque_decal, g, 0.75);
        }
    });

    // 1. Stepped Temple Stone Plinth (Primary Base)
    const plinthBaseGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.012 * S, 2, 2.35, 0.92)
    );
    const plinthBase = makeMesh('idol_plinth_base', plinthBaseGeo, matStone);
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(markNamedPart(plinthBase));
    plinthBaseGeo.dispose();

    const plinthTierGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.plinthW * 0.84, L.plinthH2 + 0.010 * S, L.plinthD * 0.84, 0.010 * S, 2, 2.30, 0.94)
    );
    const plinthTier = makeMesh('idol_plinth_tier', plinthTierGeo, matStone);
    plinthTier.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.005 * S, 0);
    animGroup.add(plinthTier);
    plinthTierGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.plinthW * 0.88, 0.011 * S, L.plinthD * 0.88, 0.004 * S, 2, 2.2)
    );
    const plinthTrim = makeMesh('idol_plinth_gold_band', plinthTrimGeo, matGoldDark);
    plinthTrim.position.set(0, L.plinthH1 + 0.002 * S, 0);
    animGroup.add(plinthTrim);
    plinthTrimGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.plaqueW, L.plaqueH, 0.014 * S, 0.004 * S, 2, 2.2)
    );
    const plaqueMesh = makeMesh('idol_plinth_plaque', plaqueGeo, matHardware);
    plaqueMesh.position.set(0, L.plinthH1 * 0.52, L.plinthD * 0.5 + 0.002 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('idol_plaque_glyph', plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.86, L.plaqueH * 0.76], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [ri, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const rivet = makeMesh(`idol_plinth_rivet_${ri}`, rivetGeo, matHardware);
        rivet.position.set(sx * L.plinthW * 0.42, L.plinthH1 - 0.002 * S, sz * L.plinthD * 0.41);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // Rear plinth buttresses for back_34 richness
    const buttressGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.032 * S, L.plinthH1 + L.plinthH2 * 0.65, 0.026 * S, 0.006 * S, 2, 2.2, 0.78)
    );
    for (const [bi, sx] of [[1, -1], [2, 1]]) {
        const buttress = makeMesh(`idol_rear_buttress_${bi}`, buttressGeo, matGoldDark);
        buttress.position.set(sx * L.plinthW * 0.24, (L.plinthH1 + L.plinthH2 * 0.65) * 0.5, -L.plinthD * 0.44);
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    // Asymmetric gold coins resting on front-right plinth ledge
    const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.016 * S, 0.004 * S], [0.015 * S, 0.007 * S], [0, 0.007 * S]
    ], 12));
    for (const [ci, cx, cz, cy, rx, rz] of [
        [1, L.plinthW * 0.34, L.plinthD * 0.32, L.plinthH1 - 0.002 * S, 0.04, -0.05],
        [2, L.plinthW * 0.31, L.plinthD * 0.28, L.plinthH1 + 0.004 * S, -0.06, 0.08]
    ]) {
        const coin = makeMesh(`idol_plinth_coin_${ci}`, coinGeo, matHardware);
        coin.position.set(cx, cy, cz);
        coin.rotation.set(rx, rand() * Math.PI, rz);
        animGroup.add(coin);
    }
    coinGeo.dispose();

    // 2. Seated Chibi Idol Torso & Ceremonial Collar (Primary Body)
    const torsoBaseY = L.plinthTopY - 0.012 * S;
    const torsoGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBelly * 0.96, 0],
        [L.rBelly * 1.06, L.torsoH * 0.28],
        [L.rBelly * 0.98, L.torsoH * 0.62],
        [L.rBelly * 0.78, L.torsoH * 0.88],
        [L.rNeck * 1.04, L.torsoH],
        [0, L.torsoH]
    ], 18, [1.08, 1.0, 0.92]));
    const torsoMesh = makeMesh('idol_torso_body', torsoGeo, matGold);
    torsoMesh.position.set(0, torsoBaseY, 0);
    animGroup.add(markNamedPart(torsoMesh));
    torsoGeo.dispose();

    // Ceremonial waist belt & stepped pectoral collar
    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBelly * 1.04, 0],
        [L.rBelly * 1.12, 0.014 * S],
        [L.rBelly * 1.12, 0.032 * S],
        [L.rBelly * 1.00, 0.040 * S],
        [0, 0.040 * S]
    ], 16, [1.08, 1.0, 0.94]));
    const waistBand = makeMesh('idol_waist_belt', waistBandGeo, matGoldDark);
    waistBand.position.set(0, torsoBaseY + L.torsoH * 0.14, 0);
    animGroup.add(waistBand);
    waistBandGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.52, 0],
        [L.rNeck * 1.62, L.neckH * 0.45],
        [L.rNeck * 1.24, L.neckH],
        [0, L.neckH]
    ], 16, [1.14, 1.0, 0.96]));
    const collarMesh = makeMesh('idol_neck_collar', collarGeo, matGoldDark);
    collarMesh.position.set(0, torsoBaseY + L.torsoH - 0.010 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Asymmetric beaded necklace pendant loop
    const beadGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 7; i++) {
        const t = (i / 6) - 0.5;
        const ang = t * 1.45;
        const bx = Math.sin(ang) * L.rNeck * 1.56;
        const bz = Math.cos(ang) * L.rNeck * 1.42 + 0.005 * S;
        const by = torsoBaseY + L.torsoH - 0.004 * S - Math.cos(ang * 1.2) * 0.012 * S;
        const bead = makeMesh(`idol_collar_bead_${i + 1}`, beadGeo, i === 3 ? matGem : matHardware);
        bead.position.set(bx, by, bz);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    // Folded Ceremonial Arms cradling the Heart Core
    const armYTop = torsoBaseY + L.torsoH * 0.80;
    const armYMid = torsoBaseY + L.torsoH * 0.46;
    const heartCenterY = torsoBaseY + L.torsoH * 0.44;
    const heartCenterZ = L.rBelly * 0.92 + 0.020 * S;

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const armPts = [
            [sx * L.rBelly * 0.72, armYTop, 0.004 * S],
            [sx * L.rBelly * 1.18, armYTop - 0.018 * H, 0.014 * S],
            [sx * L.rBelly * 1.08, armYMid, L.rBelly * 0.52],
            [sx * 0.036 * S, heartCenterY, heartCenterZ - 0.008 * S]
        ];
        const armGeo = bakeConvexEdgeHighlight(
            makeTaperedTube(armPts, [0.024 * S, 0.022 * S, 0.020 * S, 0.018 * S], 12, 8)
        );
        animGroup.add(makeMesh(`idol_arm_${side}`, armGeo, matGold));
        armGeo.dispose();

        const cuffGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.022 * S, 0.028 * S, 0.028 * S, 0.006 * S, 2, 2.3)
        );
        const cuff = makeMesh(`idol_wrist_cuff_${side}`, cuffGeo, matHardware);
        cuff.position.set(sx * 0.044 * S, heartCenterY, heartCenterZ - 0.010 * S);
        cuff.rotation.y = sx * 0.35;
        animGroup.add(cuff);
        cuffGeo.dispose();
    }

    // 3. Sacred Heart Core Crystal (core_pivot energy core)
    const heartBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHeartGem * 1.28, 0], [L.rHeartGem * 1.38, 0.010 * S],
        [L.rHeartGem * 1.15, 0.016 * S], [0, 0.012 * S]
    ], 12));
    const heartBezel = makeMesh('idol_heart_bezel', heartBezelGeo, matHardware);
    heartBezel.position.set(0, heartCenterY, heartCenterZ - 0.012 * S);
    heartBezel.rotation.x = Math.PI * 0.5;
    animGroup.add(heartBezel);
    heartBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, heartCenterY, heartCenterZ + 0.006 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.1 }
    });
    const heartGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rHeartGem, 0));
    const heartGem = makeMesh('idol_heart_gem', heartGemGeo, matGem, false);
    heartGem.scale.set(0.86, 1.18, 0.72);
    corePivot.add(markNamedPart(heartGem));
    heartGemGeo.dispose();

    // 4. Sculpted Chibi Deity Head & Face Mask (Hero Focal Point)
    const headGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.headW, L.headH, L.headD, 0.026 * S, 3, 2.35, 0.94)
    );
    const headMesh = makeMesh('idol_head_block', headGeo, matGold);
    headMesh.position.set(0, L.headY, 0);
    animGroup.add(markNamedPart(headMesh));
    headGeo.dispose();

    // Brow bar & stylized temple nose bridge
    const browGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.headW * 0.88, 0.024 * H, 0.026 * S, 0.008 * S, 2, 2.2)
    );
    const browBar = makeMesh('idol_brow_ridge', browGeo, matHardware);
    browBar.position.set(0, L.headY + L.headH * 0.22, L.headD * 0.48);
    animGroup.add(browBar);
    browGeo.dispose();

    const noseGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.028 * S, 0.044 * H, 0.028 * S, 0.007 * S, 2, 2.25, 0.78)
    );
    const noseMesh = makeMesh('idol_nose_bridge', noseGeo, matHardware);
    noseMesh.position.set(0, L.headY + L.headH * 0.01, L.headD * 0.50);
    animGroup.add(noseMesh);
    noseGeo.dispose();

    // Recessed Ceremonial Mouth Frame & Carved Teeth
    const mouthW = L.headW * 0.54;
    const mouthH = 0.032 * H;
    const mouthFrameGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(mouthW, mouthH, 0.022 * S, 0.006 * S, 0.012 * S, 0.003 * S, { upAxis: '+z' })
    );
    const mouthFrame = makeMesh('idol_mouth_frame', mouthFrameGeo, matGoldDark);
    mouthFrame.position.set(0, L.headY - L.headH * 0.24, L.headD * 0.48);
    animGroup.add(mouthFrame);
    mouthFrameGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.012 * H, 0.010 * S, 0.0025 * S, 1, 2.2));
    for (let ti = 0; ti < 4; ti++) {
        const tx = ((ti - 1.5) * 0.0155) * S;
        const tooth = makeMesh(`idol_mouth_tooth_${ti + 1}`, toothGeo, matHardware);
        tooth.position.set(tx, L.headY - L.headH * 0.24, L.headD * 0.48 + 0.004 * S);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    // Faceted Gemstone Eyes in Raised Gold Bezels
    const eyeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rEyeGem * 1.42, 0], [L.rEyeGem * 1.50, 0.009 * S],
        [L.rEyeGem * 1.18, 0.014 * S], [0, 0.010 * S]
    ], 12));
    const eyeGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEyeGem, 0));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const ex = sx * L.headW * 0.245;
        const ey = L.headY + L.headH * 0.06;
        const ez = L.headD * 0.47;

        const bezel = makeMesh(`idol_eye_bezel_${side}`, eyeBezelGeo, matGoldDark);
        bezel.position.set(ex, ey, ez);
        bezel.rotation.x = Math.PI * 0.5;
        animGroup.add(bezel);

        const eyeGem = makeMesh(`idol_eye_gem_${side}`, eyeGemGeo, matGem, false);
        eyeGem.position.set(ex, ey, ez + 0.009 * S);
        eyeGem.scale.set(1.0, 1.0, 0.65);
        animGroup.add(markNamedPart(eyeGem));
    }
    eyeBezelGeo.dispose();
    eyeGemGeo.dispose();

    // Ceremonial Ear Spools + Inset Gem Studs
    const earGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rEar * 0.72, 0], [L.rEar * 1.05, 0.014 * S],
        [L.rEar * 1.05, 0.026 * S], [L.rEar * 0.78, 0.030 * S], [0, 0.026 * S]
    ], 14));
    const earGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEar * 0.44, 0));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const ear = makeMesh(`idol_ear_spool_${side}`, earGeo, matGoldDark);
        ear.position.set(sx * (L.headW * 0.47), L.headY - 0.004 * H, 0.004 * S);
        ear.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(ear);

        const earGem = makeMesh(`idol_ear_gem_${side}`, earGemGeo, matGem, false);
        earGem.position.set(sx * (L.headW * 0.47 + 0.026 * S), L.headY - 0.004 * H, 0.004 * S);
        earGem.scale.set(0.55, 1.0, 1.0);
        animGroup.add(earGem);
    }
    earGeo.dispose();
    earGemGeo.dispose();

    // 5. Back-3/4 Polish: Dorsal Spine Ridge & Sunburst Back Medallion
    const spineGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.036 * S, L.torsoH * 0.74, 0.022 * S, 0.007 * S, 2, 2.2)
    );
    const spineMesh = makeMesh('idol_back_spine', spineGeo, matGoldDark);
    spineMesh.position.set(0, torsoBaseY + L.torsoH * 0.48, -L.rBelly * 0.86);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.05, 0.010 * S],
        [L.rMedallion * 0.94, 0.018 * S], [0, 0.018 * S]
    ], 16));
    const backMedallion = makeMesh('idol_back_medallion', medallionGeo, matHardware);
    backMedallion.position.set(0, L.headY, -L.headD * 0.46);
    backMedallion.rotation.x = -Math.PI * 0.5;
    animGroup.add(backMedallion);
    medallionGeo.dispose();

    mountSurfaceDecal('idol_back_sun_decal', backMedallion, matBackDecal, [L.rMedallion * 1.64, L.rMedallion * 1.64], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 6. Crown Crest & Optional Sunburst Headdress
    const crownBaseY = L.headY + L.headH * 0.46;
    const crownCapGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.headW * 0.84, 0.026 * H, L.headD * 0.82, 0.008 * S, 2, 2.25, 0.86)
    );
    const crownCap = makeMesh('idol_crown_cap', crownCapGeo, matGoldDark);
    crownCap.position.set(0, crownBaseY + 0.008 * H, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const crownGem = makeMesh('idol_crown_gem', crownGemGeo, matGem, false);
    crownGem.position.set(0, crownBaseY + 0.024 * H, L.headD * 0.24);
    crownGem.scale.set(1.1, 0.72, 0.9);
    animGroup.add(crownGem);
    crownGemGeo.dispose();

    if (hasSunburstCrown) {
        const crestTierGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.headW * 0.58, 0.028 * H, L.headD * 0.56, 0.007 * S, 2, 2.2, 0.80)
        );
        const crestTier = makeMesh('idol_crown_tier', crestTierGeo, matHardware);
        crestTier.position.set(0, crownBaseY + 0.032 * H, -0.006 * S);
        animGroup.add(markNamedPart(crestTier));
        crestTierGeo.dispose();

        const rayPts = [
            [-0.011 * S, 0],
            [0.011 * S, 0],
            [0.016 * S, 0.056 * H],
            [0, 0.078 * H],
            [-0.016 * S, 0.056 * H]
        ];
        const rayGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(rayPts, 0.014 * S, 0.0035 * S, { axis: 'z', bevelSegments: 2 })
        );
        const rayCount = 7;
        for (let i = 0; i < rayCount; i++) {
            const u = (i / (rayCount - 1)) - 0.5;
            const ang = u * Math.PI * 0.76;
            const ray = makeMesh(`idol_sun_ray_${i + 1}`, rayGeo, i % 2 === 0 ? matHardware : matGold);
            const rAnchor = 0.044 * S;
            ray.position.set(
                -Math.sin(ang) * rAnchor,
                crownBaseY + 0.012 * H + Math.cos(ang) * rAnchor * 0.62,
                -L.headD * 0.14
            );
            ray.rotation.z = ang;
            const centerBoost = 1.0 - Math.abs(u) * 0.34;
            ray.scale.set(1.0, centerBoost, 1.0);
            animGroup.add(ray);
        }
        rayGeo.dispose();
    }

    // 7. Optional Floating Sacred Halo Ring (ring_1_pivot, strictly clear behind head)
    if (hasHaloRing) {
        const haloZ = -L.headD * 0.56 - 0.036 * S;
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.headY + 0.014 * H, haloZ], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'z' }
        });

        const ringPts = [];
        const ringSegs = 24;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo, 0]);
        }
        const haloGeo = bakeConvexEdgeHighlight(
            makeTaperedTube(ringPts, 0.010 * S, ringSegs, 8, { closed: true, profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] })
        );
        const haloMesh = makeMesh('idol_halo_ring', haloGeo, matHardware);
        haloMesh.userData.allowFloat = true;
        ringPivot.add(markNamedPart(haloMesh));
        haloGeo.dispose();

        const haloNodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5 + Math.PI * 0.25;
            const node = makeMesh(`idol_halo_gem_${i + 1}`, haloNodeGeo, matGem, false);
            node.position.set(Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo, 0);
            node.userData.allowFloat = true;
            ringPivot.add(node);
        }
        haloNodeGeo.dispose();
    }

    // 8. Standard Pickup Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_idol_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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