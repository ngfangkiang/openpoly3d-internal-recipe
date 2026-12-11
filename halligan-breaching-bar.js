// Asset: halligan_breaching_bar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forcible-entry Halligan breaching bar with curved adze, tapered pike, split pry fork & locator beacon.

export const meta = {
    id: 'halligan_breaching_bar',
    name: 'Halligan Breaching Bar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'breaching_tool', 'energy_core'],
    sceneTags: ['weapon', 'tool', 'breaching', 'halligan', 'firefighter', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'fire_rescue', options: ['fire_rescue', 'tactical_ops', 'forged_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barLength: { type: 'number', group: 'proportion', default: 0.98, min: 0.78, max: 1.18, step: 0.08 },
        headWidth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.04 },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Engine Red', values: { finish: 'fire_rescue', accentColor: '', barLength: 0.98, headWidth: 0.36, hasLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Entry Compact Bar', values: { finish: 'tactical_ops', accentColor: '', barLength: 0.78, headWidth: 0.28, hasLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Halligan', values: { finish: 'forged_steel', accentColor: '', barLength: 1.18, headWidth: 0.46, hasLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Breacher', values: { finish: 'tactical_ops', accentColor: '#00E5FF', barLength: 1.02, headWidth: 0.36, hasLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide-Adze Forcible', values: { finish: 'fire_rescue', accentColor: '#FF9E2C', barLength: 0.88, headWidth: 0.44, hasLanyard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['firefighter_breacher_axe', 'tactical_battering_ram', 'heavy_bolt_cutters', 'rescue_gear_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['fire_rescue', 'tactical_ops', 'forged_steel'], 'fire_rescue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barLength = clamp(options.barLength, 0.78, 1.18, 0.98);
    const headWidth = clamp(options.headWidth, 0.28, 0.46, 0.36);
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, barLength, headWidth, hasLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        fire_rescue: { paint: '#C93B4B', steel: '#C2CDD8', core: '#3A414A', brass: '#D4A24C', grip: '#2B3038', lanyard: '#FF9E2C', glow: '#FF9E2C' },
        tactical_ops: { paint: '#46524A', steel: '#8E99A6', core: '#262B33', brass: '#B69458', grip: '#22262C', lanyard: '#3B8C5A', glow: '#00E5FF' },
        forged_steel: { paint: '#525964', steel: '#D0D9E2', core: '#2E343D', brass: '#D4A24C', grip: '#4A3222', lanyard: '#C93B4B', glow: '#FF6B00' }
    };
    const pal = PALETTES[finish] || PALETTES.fire_rescue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const upperSpan = barLength * 0.56 * S;
    const lowerSpan = barLength * 0.28 * S;
    const L = strictLayout({
        S,
        barLen: barLength * S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        rShaft: 0.021 * S,
        rCollar: 0.036 * S,
        upperSpan,
        lowerSpan,
        headY: upperSpan + 0.075 * S,
        headW: 0.088 * S,
        headH: 0.115 * S,
        headD: 0.112 * S,
        adzeLen: headWidth * 0.54 * S,
        adzeThickX: 0.084 * S,
        pikeLen: headWidth * 0.48 * S,
        pikeThickX: 0.046 * S,
        forkY: -(lowerSpan + 0.115 * S),
        forkLen: 0.185 * S,
        forkHeelW: 0.078 * S,
        tineThickX: 0.024 * S,
        tineOffsetX: 0.025 * S,
        hasLanyard
    });

    const matPaint = makeMat('mat_bar_paint', 'primary_surface', { color: pal.paint, roughness: 0.42, metalness: 0.08 });
    const matSteel = makeMat('mat_bar_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matCore = makeMat('mat_bar_core', 'metal_hardware', { color: pal.core, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_bar_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_bar_grip', 'secondary_trim', { color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip' });
    const matLanyard = makeMat('mat_bar_lanyard', 'cloth_accent', { color: pal.lanyard, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matBeacon = makeMat('mat_bar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.fire_rescue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bar_paint) matByName.mat_bar_paint.color.set(p.paint);
        if (matByName.mat_bar_steel) matByName.mat_bar_steel.color.set(p.steel);
        if (matByName.mat_bar_core) matByName.mat_bar_core.color.set(p.core);
        if (matByName.mat_bar_brass) matByName.mat_bar_brass.color.set(p.brass);
        if (matByName.mat_bar_grip) matByName.mat_bar_grip.color.set(p.grip);
        if (matByName.mat_bar_lanyard) matByName.mat_bar_lanyard.color.set(p.lanyard);
        if (matByName.mat_bar_beacon) {
            matByName.mat_bar_beacon.color.set(g);
            setDayEmissive(matByName.mat_bar_beacon, g, 0.30);
            setNightEmissive(matByName.mat_bar_beacon, g, 1.45);
        }
    });

    // 1. Primary Ergonomic Grip at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matCore, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'bar_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Forged Octagonal Shaft (Upper + Lower) & Secondary Offhand Grip
    const upperShaftH = (L.headY - gripRes.topY) + 0.04 * S;
    const upperShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 1.12, 0], [L.rShaft * 1.12, 0.03 * S],
        [L.rShaft, 0.05 * S], [L.rShaft * 1.04, upperShaftH * 0.52],
        [L.rShaft * 1.16, upperShaftH - 0.05 * S], [L.rShaft * 1.32, upperShaftH], [0, upperShaftH]
    ], 8), 0.12);
    const upperShaft = markNamedPart(makeMesh('bar_shaft_upper', upperShaftGeo, matCore));
    upperShaft.position.set(0, gripRes.topY - 0.015 * S, 0);
    animGroup.add(upperShaft);
    upperShaftGeo.dispose();

    const lowerShaftTop = gripRes.pommelBottomY + 0.025 * S;
    const lowerShaftH = (lowerShaftTop - L.forkY) + 0.02 * S;
    const lowerShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaft * 1.28, 0], [L.rShaft * 1.12, 0.04 * S],
        [L.rShaft, lowerShaftH * 0.55], [L.rShaft * 1.14, lowerShaftH], [0, lowerShaftH]
    ], 8), 0.12);
    const lowerShaft = markNamedPart(makeMesh('bar_shaft_lower', lowerShaftGeo, matCore));
    lowerShaft.position.set(0, L.forkY - 0.015 * S, 0);
    animGroup.add(lowerShaft);
    lowerShaftGeo.dispose();

    const offhandY = gripRes.topY + (L.headY - gripRes.topY) * 0.44;
    const offhandLen = 0.16 * S;
    const offhandGeo = makeLatheProfile([
        [0, -offhandLen * 0.5], [L.rGrip * 1.02, -offhandLen * 0.5],
        [L.rGrip * 1.08, -offhandLen * 0.34], [L.rGrip * 1.06, offhandLen * 0.34],
        [L.rGrip * 1.02, offhandLen * 0.5], [0, offhandLen * 0.5]
    ], 14);
    const offhandSleeve = markNamedPart(makeMesh('bar_upper_grip_sleeve', offhandGeo, matGrip));
    offhandSleeve.position.set(0, offhandY, 0);
    animGroup.add(offhandSleeve);
    offhandGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.08, offhandY - offhandLen * 0.42, offhandY + offhandLen * 0.42, {
        turns: 4.5, samples: 40, thickness: 0.004 * S, width: 0.016 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('bar_upper_grip_wrap', offhandWrapGeo, matPaint));
    offhandWrapGeo.dispose();

    // 3. Protective Hand-Guard Collars & Head-Neck Collar
    const makeCollarMesh = (name, yPos, rOuter, hVal, mat) => {
        const g = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -hVal * 0.5], [rOuter * 0.86, -hVal * 0.5], [rOuter, -hVal * 0.25],
            [rOuter, hVal * 0.25], [rOuter * 0.86, hVal * 0.5], [0, hVal * 0.5]
        ], 12), 0.14);
        const m = markNamedPart(makeMesh(name, g, mat));
        m.position.set(0, yPos, 0);
        animGroup.add(m);
        g.dispose();
        return m;
    };
    makeCollarMesh('bar_collar_lower', gripRes.pommelBottomY - 0.012 * S, L.rCollar * 0.96, 0.036 * S, matPaint);
    makeCollarMesh('bar_collar_upper', gripRes.topY + 0.016 * S, L.rCollar * 1.02, 0.038 * S, matPaint);
    const neckY = L.headY - L.headH * 0.58;
    makeCollarMesh('bar_collar_neck', neckY, L.rCollar * 1.18, 0.056 * S, matPaint);

    // 4. Breaching Head Block, Reinforced Cheeks, Top Striker Anvil, Adze (+Z) & Pike (-Z)
    const headBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.018 * S, 2, 2.45), 0.14);
    const headBlock = markNamedPart(makeMesh('bar_head_block', headBlockGeo, matPaint));
    headBlock.position.set(0, L.headY, 0);
    animGroup.add(headBlock);
    headBlockGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.headH * 0.72, L.headD * 0.76, 0.006 * S, 2, 2.4), 0.14);
    const cheekL = markNamedPart(makeMesh('bar_head_cheek_l', cheekGeo, matCore));
    cheekL.position.set(L.headW * 0.5 + 0.004 * S, L.headY, 0);
    animGroup.add(cheekL);
    const cheekR = markNamedPart(makeMesh('bar_head_cheek_r', cheekGeo, matCore));
    cheekR.position.set(-(L.headW * 0.5 + 0.004 * S), L.headY, 0);
    animGroup.add(cheekR);
    cheekGeo.dispose();

    const anvilY = L.headY + L.headH * 0.5 + 0.012 * S;
    const anvilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.84, 0.036 * S, L.headD * 0.82, 0.009 * S, 2, 2.5), 0.15);
    const anvilMesh = markNamedPart(makeMesh('bar_head_anvil', anvilGeo, matSteel));
    anvilMesh.position.set(0, anvilY, 0);
    animGroup.add(anvilMesh);
    anvilGeo.dispose();

    const anvilRecessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.headW * 0.62, 0.016 * S, L.headD * 0.60, 0.010 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' }), 0.12);
    const anvilRecess = makeMesh('bar_head_anvil_recess', anvilRecessGeo, matCore);
    anvilRecess.position.set(0, anvilY + 0.019 * S, 0);
    animGroup.add(anvilRecess);
    anvilRecessGeo.dispose();

    // Curved Wide Adze Blade (+Z)
    const adzeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.038 * S],
        [L.adzeLen * 0.42, 0.032 * S],
        [L.adzeLen * 0.82, 0.016 * S],
        [L.adzeLen, -0.004 * S],
        [L.adzeLen * 0.96, -0.024 * S],
        [L.adzeLen * 0.56, -0.018 * S],
        [L.adzeLen * 0.18, -0.026 * S],
        [0, -0.036 * S]
    ], L.adzeThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.16);
    const adzeMesh = markNamedPart(makeMesh('bar_adze_blade', adzeGeo, matSteel));
    adzeMesh.position.set(0, L.headY + 0.006 * S, L.headD * 0.34);
    animGroup.add(adzeMesh);
    adzeGeo.dispose();

    const adzeRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, L.adzeLen * 0.66, 0.007 * S, 2, 2.4), 0.14);
    const adzeRib = makeMesh('bar_adze_bevel_rib', adzeRibGeo, matCore);
    adzeRib.position.set(0, L.headY + 0.028 * S, L.headD * 0.38 + L.adzeLen * 0.32);
    adzeRib.rotation.x = 0.14;
    animGroup.add(adzeRib);
    adzeRibGeo.dispose();

    // Tapered Breaching Pike / Pick (-Z)
    const pikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.032 * S],
        [-L.pikeLen * 0.38, 0.024 * S],
        [-L.pikeLen * 0.78, 0.004 * S],
        [-L.pikeLen, -0.018 * S],
        [-L.pikeLen * 0.94, -0.034 * S],
        [-L.pikeLen * 0.54, -0.024 * S],
        [-L.pikeLen * 0.18, -0.026 * S],
        [0, -0.032 * S]
    ], L.pikeThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
    const pikeMesh = markNamedPart(makeMesh('bar_pike_spike', pikeGeo, matSteel));
    pikeMesh.position.set(0, L.headY + 0.004 * S, -L.headD * 0.34);
    animGroup.add(pikeMesh);
    pikeGeo.dispose();

    const pikeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pikeThickX * 1.38, 0.078 * S, 0.036 * S, 0.009 * S, 2, 2.45), 0.14);
    const pikeCollar = makeMesh('bar_pike_collar', pikeCollarGeo, matCore);
    pikeCollar.position.set(0, L.headY + 0.004 * S, -L.headD * 0.50);
    animGroup.add(pikeCollar);
    pikeCollarGeo.dispose();

    // 5. Lower Split Pry Fork / Claw (-Y)
    makeCollarMesh('bar_fork_collar', L.forkY + 0.022 * S, L.rCollar * 1.10, 0.044 * S, matPaint);

    const forkHeelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.030 * S, 0.020 * S],
        [0.032 * S, 0.020 * S],
        [0.052 * S, -0.032 * S],
        [0.040 * S, -0.072 * S],
        [-0.012 * S, -0.078 * S],
        [-0.038 * S, -0.034 * S]
    ], L.forkHeelW, 0.009 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const forkHeel = markNamedPart(makeMesh('bar_fork_heel', forkHeelGeo, matCore));
    forkHeel.position.set(0, L.forkY - 0.008 * S, 0);
    animGroup.add(forkHeel);
    forkHeelGeo.dispose();

    const heelBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forkHeelW * 0.72, 0.044 * S, 0.034 * S, 0.009 * S, 2, 2.45), 0.14);
    const heelBoss = makeMesh('bar_fork_heel_boss', heelBossGeo, matSteel);
    heelBoss.position.set(0, L.forkY - 0.038 * S, -0.034 * S);
    animGroup.add(heelBoss);
    heelBossGeo.dispose();

    const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.002 * S, -0.042 * S],
        [0.044 * S, -0.044 * S],
        [0.076 * S, -0.105 * S],
        [0.098 * S, -L.forkLen + 0.012 * S],
        [0.084 * S, -L.forkLen],
        [0.042 * S, -0.125 * S],
        [-0.006 * S, -0.068 * S]
    ], L.tineThickX, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
    for (const sx of [-1, 1]) {
        const tine = markNamedPart(makeMesh(`bar_fork_tine_${sx > 0 ? 'l' : 'r'}`, tineGeo, matSteel));
        tine.position.set(sx * L.tineOffsetX, L.forkY - 0.006 * S, 0);
        animGroup.add(tine);
    }
    tineGeo.dispose();

    // 6. Oversized Chunky Bolts & Rivets + 256px Side Decals
    const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.012 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const [tag, dy, dz] of [['tf', 0.028 * S, 0.028 * S], ['tb', 0.028 * S, -0.028 * S], ['bf', -0.028 * S, 0.028 * S], ['bb', -0.028 * S, -0.028 * S]]) {
            const b = makeMesh(`bar_bolt_${sx > 0 ? 'l' : 'r'}_${tag}`, boltGeo, matBrass);
            b.position.set(sx * (L.headW * 0.5 + 0.014 * S), L.headY + dy, dz);
            animGroup.add(b);
        }
    }
    boltGeo.dispose();

    const badgeMat = makeCanvasDecal('mat_bar_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        for (let i = -h; i < w + h; i += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 16, 0);
            ctx2d.lineTo(i - 20, h * 0.24);
            ctx2d.lineTo(i - 36, h * 0.24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FD-04', w * 0.5, h * 0.54, w * 0.80);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('HALLIGAN', w * 0.5, h * 0.80, w * 0.80);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('bar_decal_badge_l', cheekL, badgeMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('bar_decal_badge_r', cheekR, badgeMat, [0.056 * S, 0.056 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 7. Tactical Locator Beacon (`core_pivot`) on Head-Neck Collar (+Z)
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.024 * S, 0.009 * S, 2, 2.45), 0.14);
    const bezelMesh = markNamedPart(makeMesh('bar_core_bezel', bezelGeo, matCore));
    bezelMesh.position.set(0, neckY, L.rCollar * 1.06);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, neckY, L.rCollar * 1.18], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    corePivot.add(makeMesh('bar_core_beacon', beaconGeo, matBeacon, false));
    beaconGeo.dispose();

    // 8. Optional Bolted D-Ring & Skinned Paracord Lanyard (`hasLanyard`)
    if (L.hasLanyard) {
        const mountY = L.forkY + 0.022 * S;
        const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.028 * S, 0.007 * S, 2, 2.4), 0.12);
        const lanyardMount = makeMesh('bar_lanyard_mount', mountGeo, matCore);
        lanyardMount.position.set(0, mountY, -(L.rCollar * 1.05));
        animGroup.add(lanyardMount);
        mountGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const lanyardRing = makeMesh('bar_lanyard_ring', ringGeo, matBrass);
        lanyardRing.position.set(0, mountY - 0.012 * S, -(L.rCollar * 1.32));
        lanyardRing.rotation.y = Math.PI * 0.5;
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, mountY - 0.020 * S, -(L.rCollar * 1.38)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const lanyard = makeSkinnedTube('bar_lanyard_cord', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.016 * S], [0.010 * S, -0.132 * S, -0.022 * S]
        ], [0.013 * S, 0.018 * S, 0.008 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 9. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, anvilY + 0.028 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_halligan_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}