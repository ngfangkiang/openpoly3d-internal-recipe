// Asset: pearl_strand | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted graduated pearl strand draped on a tilted velvet jeweler's cushion with gilded filigree clasp & optional baroque drop pendant.

export const meta = {
    id: 'pearl_strand',
    name: 'Pearl Strand',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'luxury_jewelry'],
    sceneTags: ['pearl', 'necklace', 'jewelry', 'loot', 'treasure', 'pickup', 'royal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        pearlTint: { type: 'select', group: 'style', default: 'akoya_ivory', options: ['akoya_ivory', 'tahitian_noir', 'rose_blush'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pearlCount: { type: 'number', group: 'proportion', default: 16, min: 12, max: 22, step: 2 },
        strandTiers: { type: 'select', group: 'structure', default: 'single', options: ['single', 'double'] },
        hasDropPendant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Akoya Pearl Strand', values: { pearlTint: 'akoya_ivory', accentColor: '', pearlCount: 16, strandTiers: 'single', hasDropPendant: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Choker Strand', values: { pearlTint: 'rose_blush', accentColor: '', pearlCount: 12, strandTiers: 'single', hasDropPendant: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Double-Tier Strand', values: { pearlTint: 'akoya_ivory', accentColor: '', pearlCount: 20, strandTiers: 'double', hasDropPendant: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Tahitian Strand', values: { pearlTint: 'tahitian_noir', accentColor: '#00E5FF', pearlCount: 18, strandTiers: 'single', hasDropPendant: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Double Opera Strand', values: { pearlTint: 'rose_blush', accentColor: '#FF3B6B', pearlCount: 16, strandTiers: 'double', hasDropPendant: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['velvet_jewelry_box', 'gilded_signet_ring', 'royal_tiara_crown', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const pearlTint = pick(options.pearlTint, ['akoya_ivory', 'tahitian_noir', 'rose_blush'], 'akoya_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pearlCount = clampInt(options.pearlCount, 12, 22, 16);
    const strandTiers = pick(options.strandTiers, ['single', 'double'], 'single');
    const hasDropPendant = options.hasDropPendant !== undefined ? Boolean(options.hasDropPendant) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ pearlTint, accentColor, pearlCount, strandTiers, hasDropPendant, nightMode, scale: S });

    const PALETTES = {
        akoya_ivory: { pearl: '#F8F2E7', cord: '#E5D8C3', velvet: '#1D2C4D', wood: '#5C3A24', gold: '#D8A94B', gem: '#2F81F7', label: 'AKOYA · AAA' },
        tahitian_noir: { pearl: '#4A5563', cord: '#2D343E', velvet: '#3A1F33', wood: '#3F2B22', gold: '#C8CFD8', gem: '#00E5FF', label: 'TAHITIAN · NOIR' },
        rose_blush: { pearl: '#F6DCE0', cord: '#E8C5CC', velvet: '#2E3B36', wood: '#6E472B', gold: '#DF9F7A', gem: '#FF3B6B', label: 'ROSE · BLUSH' }
    };
    const pal = PALETTES[pearlTint] || PALETTES.akoya_ivory;
    const gemHex = resolveHex(accentColor, pal.gem);

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: strandTiers === 'double' ? 'legendary' : 'epic'
    });

    const L = strictLayout({
        S,
        baseW: 0.44 * S,
        baseH: 0.056 * S,
        baseD: 0.42 * S,
        footH: 0.022 * S,
        padW: 0.33 * S,
        padH: 0.044 * S,
        padD: 0.31 * S,
        padTiltRad: 0.34,
        cushionY: 0.146 * S,
        rLoopX: 0.116 * S,
        rLoopZ: 0.110 * S,
        rInnerX: 0.080 * S,
        rInnerZ: 0.076 * S,
        rPearlMin: 0.0120 * S,
        rPearlMax: 0.0178 * S,
        rCord: 0.0028 * S
    });

    const matPearl = makeMat('mat_pearl_nacre', 'organic_skin', {
        color: pal.pearl, roughness: 0.14, metalness: 0.16,
        hdrMetalness: 0.28, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08, aoMode: 'warm'
    });
    const matCord = makeMat('mat_silk_cord', 'secondary_trim', {
        color: pal.cord, roughness: 0.64, metalness: 0.04, microKind: 'cloth'
    });
    const matVelvet = makeMat('mat_velvet_pad', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_wood_plinth', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matGold = makeMat('mat_gold_hardware', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGem = makeMat('mat_pendant_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.pearlTint] || PALETTES.akoya_ivory;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pearl_nacre) matByName.mat_pearl_nacre.color.set(p.pearl);
        if (matByName.mat_silk_cord) matByName.mat_silk_cord.color.set(p.cord);
        if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.velvet);
        if (matByName.mat_wood_plinth) matByName.mat_wood_plinth.color.set(p.wood);
        if (matByName.mat_gold_hardware) matByName.mat_gold_hardware.color.set(p.gold);
        if (matByName.mat_pendant_gem) {
            matByName.mat_pendant_gem.color.set(g);
            setDayEmissive(matByName.mat_pendant_gem, g, 0.30);
            setNightEmissive(matByName.mat_pendant_gem, g, 1.45);
        }
    });

    // 1. Hardwood Jeweler's Presentation Plinth, Feet & Recessed Velvet Tray
    const basePlinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, 2, 2.4);
    const basePlinth = markNamedPart(makeMesh('strand_base_plinth', basePlinthGeo, matWood));
    basePlinth.position.set(0, 0.014 * S + L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.028 * S, 0.009 * S], [0.024 * S, L.footH], [0, L.footH]
    ], 12));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`strand_base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGold);
            foot.position.set(sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.39));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const trayGeo = makeRecessedPanel(L.baseW * 0.90, 0.024 * S, L.baseD * 0.90, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('strand_velvet_tray', trayGeo, matGold));
    trayMesh.position.set(0, 0.014 * S + L.baseH + 0.008 * S, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const cradleGeo = makeRoundedBox(L.padW * 0.76, 0.120 * S, 0.105 * S, 0.016 * S, 2, 2.3);
    const rearCradle = makeMesh('strand_rear_cradle', cradleGeo, matWood);
    rearCradle.position.set(0, 0.130 * S, -0.078 * S);
    animGroup.add(rearCradle);
    cradleGeo.dispose();

    const rearTrimGeo = makeRoundedBox(L.padW * 0.58, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const rearTrim = makeMesh('strand_rear_brass_bar', rearTrimGeo, matGold);
    rearTrim.position.set(0, 0.118 * S, -0.130 * S);
    animGroup.add(rearTrim);
    rearTrimGeo.dispose();

    const plaqueBezelGeo = makeRoundedBox(0.165 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.5);
    const plaqueBezel = markNamedPart(makeMesh('strand_plaque_bezel', plaqueBezelGeo, matGold));
    mountOnBounds(plaqueBezel, basePlinth, '+z', 0.006 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_strand_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F7EFE0';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.label, w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('strand_plaque_face', plaqueBezel, matPlaque, [0.144 * S, 0.026 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 2. Tilted Velvet Display Cushion
    const cushionGroup = makeGroup('strand_display_plane');
    cushionGroup.position.set(0, L.cushionY, 0);
    cushionGroup.rotation.x = L.padTiltRad;
    animGroup.add(cushionGroup);

    const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.022 * S, 3, 2.35);
    const velvetPad = markNamedPart(makeMesh('strand_velvet_pillow', padGeo, matVelvet));
    cushionGroup.add(velvetPad);
    padGeo.dispose();

    const padTopY = L.padH * 0.5;

    // Gold piping rail framing the velvet cushion underside
    const pipePts = [
        [-L.padW * 0.46, 0, -L.padD * 0.46],
        [L.padW * 0.46, 0, -L.padD * 0.46],
        [L.padW * 0.46, 0, L.padD * 0.46],
        [-L.padW * 0.46, 0, L.padD * 0.46]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.0055 * S, 24, 6, { closed: true, profile: 'round' });
    cushionGroup.add(makeMesh('strand_pillow_gold_piping', pipeGeo, matGold));
    pipeGeo.dispose();

    // Shared unit sculpted pearl geometry (subtle organic oblate nacre shape)
    const unitPearlGeo = makeLatheProfile([
        [0, -0.95], [0.46, -0.84], [0.84, -0.52], [1.0, 0],
        [0.86, 0.50], [0.48, 0.83], [0, 0.95]
    ], 12);

    const rondelleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.004 * S, -0.0032 * S], [0.0095 * S, -0.0024 * S], [0.0112 * S, 0],
        [0.0095 * S, 0.0024 * S], [0.004 * S, 0.0032 * S]
    ], 10));

    const evalOuterPos = (theta) => {
        const x = L.rLoopX * Math.sin(theta);
        const z = -L.rLoopZ * Math.cos(theta) + 0.014 * S * (1 - Math.cos(theta)) * 0.5;
        return [x, z];
    };

    const evalInnerPos = (theta) => {
        const blend = Math.pow(Math.sin(theta * 0.5), 0.72);
        const rx = L.rInnerX * blend + (L.rLoopX * 0.14) * (1 - blend);
        const rz = L.rInnerZ * blend + L.rLoopZ * (1 - blend);
        const x = rx * Math.sin(theta);
        const z = -rz * Math.cos(theta) - 0.008 * S * blend;
        return [x, z];
    };

    // 3. Primary Graduated Pearl Strand & Silk Knotting Cord
    const outerCordPts = [];
    for (let k = 0; k <= 36; k++) {
        const t = (k / 36) * Math.PI * 2;
        const [px, pz] = evalOuterPos(t);
        const grad = 0.5 * (1 - Math.cos(t));
        const rP = L.rPearlMin + (L.rPearlMax - L.rPearlMin) * grad;
        outerCordPts.push([px, padTopY + rP * 0.78, pz]);
    }
    const outerCordGeo = makeTaperedTube(outerCordPts, L.rCord, 36, 6, { closed: true, profile: 'round' });
    cushionGroup.add(markNamedPart(makeMesh('strand_outer_silk_cord', outerCordGeo, matCord)));
    outerCordGeo.dispose();

    const claspGapRad = 0.24;
    for (let i = 0; i < pearlCount; i++) {
        const u = (i + 0.5) / pearlCount;
        const theta = claspGapRad + u * (Math.PI * 2 - claspGapRad * 2);
        const [px, pz] = evalOuterPos(theta);
        const grad = 0.5 * (1 - Math.cos(theta));
        const rP = L.rPearlMin + (L.rPearlMax - L.rPearlMin) * grad;
        const pearl = makeMesh(`strand_pearl_outer_${i + 1}`, unitPearlGeo, matPearl);
        pearl.position.set(px, padTopY + rP * 0.78, pz);
        pearl.scale.setScalar(rP);
        cushionGroup.add(pearl);
    }

    // Gold rondelle spacers flanking the front hero pearls
    for (const angOff of [-0.46, -0.18, 0.18, 0.46]) {
        const theta = Math.PI + angOff;
        const [px, pz] = evalOuterPos(theta);
        const [px2, pz2] = evalOuterPos(theta + 0.02);
        const yaw = Math.atan2(px2 - px, pz2 - pz);
        const rond = makeMesh(`strand_rondelle_${angOff < 0 ? 'r' : 'l'}_${Math.round(Math.abs(angOff) * 100)}`, rondelleGeo, matGold);
        rond.position.set(px, padTopY + L.rPearlMax * 0.76, pz);
        rond.rotation.set(Math.PI * 0.5, yaw, 0);
        cushionGroup.add(rond);
    }

    // 4. Optional Second Opera Tier Strand (Structure Knob)
    if (strandTiers === 'double') {
        const innerCordPts = [];
        for (let k = 0; k <= 32; k++) {
            const t = (k / 32) * Math.PI * 2;
            const [px, pz] = evalInnerPos(t);
            const grad = 0.5 * (1 - Math.cos(t));
            const rP = (L.rPearlMin * 0.86) + (L.rPearlMax * 0.82 - L.rPearlMin * 0.86) * grad;
            innerCordPts.push([px, padTopY + rP * 0.78, pz]);
        }
        const innerCordGeo = makeTaperedTube(innerCordPts, L.rCord * 0.92, 32, 6, { closed: true, profile: 'round' });
        cushionGroup.add(markNamedPart(makeMesh('strand_inner_silk_cord', innerCordGeo, matCord)));
        innerCordGeo.dispose();

        const innerCount = Math.max(10, pearlCount - 4);
        const innerGapRad = 0.34;
        for (let i = 0; i < innerCount; i++) {
            const u = (i + 0.5) / innerCount;
            const theta = innerGapRad + u * (Math.PI * 2 - innerGapRad * 2);
            const [px, pz] = evalInnerPos(theta);
            const grad = 0.5 * (1 - Math.cos(theta));
            const rP = (L.rPearlMin * 0.86) + (L.rPearlMax * 0.82 - L.rPearlMin * 0.86) * grad;
            const pearl = makeMesh(`strand_pearl_inner_${i + 1}`, unitPearlGeo, matPearl);
            pearl.position.set(px, padTopY + rP * 0.78, pz);
            pearl.scale.setScalar(rP);
            cushionGroup.add(pearl);
        }
    }

    unitPearlGeo.dispose();
    rondelleGeo.dispose();

    // 5. Ornate Rear Filigree Gold Box Clasp
    const claspZ = -L.rLoopZ;
    const claspY = padTopY + 0.010 * S;
    const claspBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.017 * S, 0.022 * S, 0.006 * S, 2, 2.5));
    const claspBody = markNamedPart(makeMesh('strand_filigree_clasp', claspBodyGeo, matGold));
    claspBody.position.set(0, claspY, claspZ);
    cushionGroup.add(claspBody);
    claspBodyGeo.dispose();

    const claspRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.008 * S, 0.015 * S, 0.003 * S, 2, 2.4));
    const claspRim = makeMesh('strand_clasp_bezel', claspRimGeo, matGold);
    claspRim.position.set(0, claspY + 0.009 * S, claspZ);
    cushionGroup.add(claspRim);
    claspRimGeo.dispose();

    const claspLatchGeo = makeRoundedBox(0.012 * S, 0.009 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const claspLatch = makeMesh('strand_clasp_safety_latch', claspLatchGeo, matGold);
    claspLatch.position.set(0.024 * S, claspY + 0.002 * S, claspZ - 0.008 * S);
    cushionGroup.add(claspLatch);
    claspLatchGeo.dispose();

    const coneGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.0065 * S, 0], [0.0040 * S, 0.014 * S], [0, 0.016 * S]
    ], 10));
    for (const sx of [-1, 1]) {
        const cone = makeMesh(`strand_clasp_cone_${sx > 0 ? 'l' : 'r'}`, coneGeo, matGold);
        cone.position.set(sx * 0.020 * S, claspY, claspZ);
        cone.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cushionGroup.add(cone);
    }
    coneGeo.dispose();

    // 6. Focal Core Pivot + Optional Baroque Teardrop Pendant (Structure Knob)
    const [frontX, frontZ] = evalOuterPos(Math.PI);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));

    if (hasDropPendant) {
        const bailPts = [
            [frontX, padTopY + L.rPearlMax * 0.78, frontZ - 0.004 * S],
            [frontX, padTopY + L.rPearlMax * 0.96, frontZ + 0.008 * S],
            [frontX, padTopY + 0.014 * S, frontZ + 0.020 * S]
        ];
        const bailGeo = makeTaperedTube(bailPts, 0.0042 * S, 10, 6, { profile: 'strap' });
        cushionGroup.add(markNamedPart(makeMesh('strand_pendant_bail', bailGeo, matGold)));
        bailGeo.dispose();

        const bezelSettingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.0135 * S, 0], [0.0145 * S, 0.009 * S], [0.010 * S, 0.011 * S], [0, 0.006 * S]
        ], 10));
        const bezelSetting = makeMesh('strand_pendant_bezel', bezelSettingGeo, matGold);
        bezelSetting.position.set(frontX, padTopY + 0.006 * S, frontZ + 0.020 * S);
        cushionGroup.add(bezelSetting);
        bezelSettingGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cushionGroup, [frontX, padTopY + 0.015 * S, frontZ + 0.020 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemMesh = makeMesh('strand_pendant_gem', gemGeo, matGem, false);
        gemMesh.scale.set(1.0, 0.65, 1.0);
        corePivot.add(gemMesh);

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.0075 * S, 0.002 * S], [0.0105 * S, 0.010 * S], [0.0065 * S, 0.012 * S], [0, 0.008 * S]
        ], 10));
        const dropCap = makeMesh('strand_drop_crown_cap', capGeo, matGold);
        dropCap.position.set(frontX, padTopY + 0.011 * S, frontZ + 0.028 * S);
        dropCap.rotation.x = Math.PI * 0.5;
        cushionGroup.add(dropCap);
        capGeo.dispose();

        const dropPearlGeo = makeLatheProfile([
            [0, 0], [0.0075 * S, 0.004 * S], [0.0140 * S, 0.016 * S],
            [0.0168 * S, 0.026 * S], [0.0125 * S, 0.036 * S], [0, 0.041 * S]
        ], 14);
        const dropPearl = markNamedPart(makeMesh('strand_baroque_drop_pearl', dropPearlGeo, matPearl));
        dropPearl.position.set(frontX, padTopY + 0.011 * S, frontZ + 0.031 * S);
        dropPearl.rotation.x = Math.PI * 0.5;
        cushionGroup.add(dropPearl);
        dropPearlGeo.dispose();
    } else {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cushionGroup, [0, claspY + 0.013 * S, claspZ], {
            role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const claspGem = makeMesh('strand_clasp_gem', gemGeo, matGem, false);
        claspGem.scale.set(0.75, 0.52, 0.75);
        corePivot.add(claspGem);
    }
    gemGeo.dispose();

    // 7. Asymmetric Artisan Detail: Gold-Trimmed Authenticity Silk Ribbon & Wax Seal Charm
    const ribbonGeo = makeRoundedBox(0.038 * S, 0.006 * S, 0.068 * S, 0.002 * S, 2, 2.3);
    const authRibbon = makeMesh('strand_authenticity_ribbon', ribbonGeo, matCord);
    authRibbon.position.set(L.padW * 0.34, padTopY + 0.001 * S, L.padD * 0.30);
    authRibbon.rotation.y = -0.32;
    cushionGroup.add(authRibbon);
    ribbonGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.015 * S, 0.004 * S], [0.012 * S, 0.007 * S], [0, 0.007 * S]
    ], 12));
    const waxSeal = makeMesh('strand_gold_seal_charm', sealGeo, matGold);
    waxSeal.position.set(L.padW * 0.35, padTopY + 0.003 * S, L.padD * 0.33);
    cushionGroup.add(waxSeal);
    sealGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.cushionY + 0.02 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pearl_strand_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}