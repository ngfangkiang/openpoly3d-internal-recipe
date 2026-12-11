// Asset: wooden_tower_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer chunky oak-and-iron tower shield with heraldic crest, ward core, and full rear arm harness.

export const meta = {
    id: 'wooden_tower_shield',
    name: 'Wooden Tower Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heavy_block', 'rear_arm_straps', 'heraldry_face'],
    sceneTags: ['shield', 'tower_shield', 'wooden', 'medieval', 'paladin', 'fortress', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'dark_walnut', 'gilded_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.08, min: 0.88, max: 1.28, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.04 },
        hasIronSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Fortress Shield', values: { woodFinish: 'oak_iron', accentColor: '', shieldHeight: 1.08, shieldWidth: 0.56, hasIronSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Garrison Pavise', values: { woodFinish: 'oak_iron', accentColor: '', shieldHeight: 0.88, shieldWidth: 0.44, hasIronSpikes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Siege Bulwark', values: { woodFinish: 'gilded_cedar', accentColor: '', shieldHeight: 1.28, shieldWidth: 0.68, hasIronSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Ward Bulwark', values: { woodFinish: 'dark_walnut', accentColor: '#FF9E2C', shieldHeight: 1.12, shieldWidth: 0.56, hasIronSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Broad Scutum', values: { woodFinish: 'gilded_cedar', accentColor: '#2F6FD6', shieldHeight: 0.96, shieldWidth: 0.64, hasIronSpikes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'iron_battle_axe', 'wooden_buckler_shield', 'medieval_knight_helm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['oak_iron', 'dark_walnut', 'gilded_cedar'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.88, 1.28, 1.08);
    const shieldWidth = clamp(options.shieldWidth, 0.44, 0.68, 0.56);
    const hasIronSpikes = options.hasIronSpikes !== undefined ? Boolean(options.hasIronSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, shieldHeight, shieldWidth, hasIronSpikes, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: woodFinish === 'gilded_cedar' ? 'legendary' : 'rare' });

    const PALETTES = {
        oak_iron: { wood: '#9C6B3F', woodAlt: '#82552F', woodDark: '#6E4726', iron: '#434B56', brass: '#D4A24C', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' },
        dark_walnut: { wood: '#6A4428', woodAlt: '#56361F', woodDark: '#3E2616', iron: '#343A44', brass: '#B88940', leather: '#422918', cloth: '#2F6FD6', glow: '#FF9E2C' },
        gilded_cedar: { wood: '#B07442', woodAlt: '#965F34', woodDark: '#734624', iron: '#5B6472', brass: '#E2B354', leather: '#643E24', cloth: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.oak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = shieldHeight * S;
    const W = shieldWidth * S;
    const L = strictLayout({
        S, H, W,
        halfH: H * 0.5,
        halfW: W * 0.5,
        rimBorder: 0.046 * S,
        coreThick: 0.044 * S,
        rimThick: 0.068 * S,
        shieldBackZ: 0.072 * S,
        shieldCenterZ: 0.094 * S,
        shieldFrontZ: 0.116 * S,
        plankThick: 0.022 * S,
        plankCenterZ: 0.114 * S,
        strapThick: 0.018 * S,
        strapH: 0.050 * H,
        upperStrapY: 0.35 * H,
        lowerStrapY: -0.32 * H,
        bossY: -0.03 * H,
        rBoss: Math.min(0.20 * W, 0.105 * H),
        crestY: 0.20 * H,
        rCrest: Math.min(0.145 * W, 0.075 * H),
        rGrip: 0.022 * S,
        gripLen: 0.19 * S,
        rRivet: 0.011 * S,
        hasIronSpikes
    });

    const matWoodMain = makeMat('mat_shield_wood_main', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm' });
    const matWoodAlt = makeMat('mat_shield_wood_alt', 'wood_natural', { color: pal.woodAlt, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm' });
    const matWoodDark = makeMat('mat_shield_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm' });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_shield_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_shield_ward_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.oak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_wood_main) matByName.mat_shield_wood_main.color.set(p.wood);
        if (matByName.mat_shield_wood_alt) matByName.mat_shield_wood_alt.color.set(p.woodAlt);
        if (matByName.mat_shield_wood_dark) matByName.mat_shield_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_ward_gem) {
            matByName.mat_shield_ward_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_ward_gem, g, 0.25);
            setNightEmissive(matByName.mat_shield_ward_gem, g, 1.40);
        }
    });

    const outerPts = [
        [-L.halfW * 0.72, -L.halfH],
        [L.halfW * 0.72, -L.halfH],
        [L.halfW * 0.94, -L.halfH * 0.56],
        [L.halfW, L.halfH * 0.10],
        [L.halfW * 0.96, L.halfH * 0.72],
        [L.halfW * 0.52, L.halfH * 0.95],
        [0, L.halfH],
        [-L.halfW * 0.52, L.halfH * 0.95],
        [-L.halfW * 0.96, L.halfH * 0.72],
        [-L.halfW, L.halfH * 0.10],
        [-L.halfW * 0.94, -L.halfH * 0.56]
    ];
    const insetX = (L.halfW - L.rimBorder) / L.halfW;
    const insetY = (L.halfH - L.rimBorder) / L.halfH;
    const innerHolePts = outerPts.map(([x, y]) => [x * insetX, y * insetY]);
    const corePts = outerPts.map(([x, y]) => [x * (insetX + 0.03), y * (insetY + 0.02)]);

    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.rimThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2, holes: [innerHolePts]
    }), 0.14);
    const rimMesh = markNamedPart(makeMesh('shield_iron_rim', rimGeo, matIron));
    rimMesh.position.set(0, 0, L.shieldCenterZ + 0.004 * S);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corePts, L.coreThick, 0.008 * S, {
        axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 2
    }), 0.08);
    const coreMesh = markNamedPart(makeMesh('shield_oak_core', coreGeo, matWoodDark));
    coreMesh.position.set(0, 0, L.shieldCenterZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const innerW = (L.halfW - L.rimBorder) * 2.0;
    const plankCount = 5;
    const plankW = (innerW - 0.016 * S) / plankCount;
    const plankHeights = [0.76, 0.88, 0.92, 0.88, 0.76];
    for (let i = 0; i < plankCount; i++) {
        const px = -innerW * 0.5 + 0.008 * S + plankW * (i + 0.5);
        const ph = (L.halfH - L.rimBorder) * 2.0 * plankHeights[i];
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW - 0.006 * S, ph, L.plankThick, 0.006 * S, 2, 2.35), 0.06);
        const pMesh = makeMesh(`shield_plank_${i}`, pGeo, i % 2 === 0 ? matWoodMain : matWoodAlt);
        pMesh.position.set(px, -0.01 * L.H, L.plankCenterZ + (i % 2 === 0 ? 0.002 * S : 0));
        pMesh.rotation.z = (rand() - 0.5) * 0.012;
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    const strapWTop = W * 0.90;
    const strapWBot = W * 0.86;
    const strapTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapWTop, L.strapH, L.strapThick, 0.008 * S, 2, 2.45), 0.14);
    const strapTop = markNamedPart(makeMesh('front_strap_top', strapTopGeo, matIron));
    strapTop.position.set(0, L.upperStrapY, L.shieldFrontZ + 0.012 * S);
    animGroup.add(strapTop);
    strapTopGeo.dispose();

    const strapBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapWBot, L.strapH, L.strapThick, 0.008 * S, 2, 2.45), 0.14);
    const strapBot = markNamedPart(makeMesh('front_strap_bot', strapBotGeo, matIron));
    strapBot.position.set(0, L.lowerStrapY, L.shieldFrontZ + 0.012 * S);
    animGroup.add(strapBot);
    strapBotGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const strapRivetXs = [-0.36, -0.18, 0, 0.18, 0.36];
    for (const [si, sy] of [L.upperStrapY, L.lowerStrapY].entries()) {
        for (const [ri, rxFrac] of strapRivetXs.entries()) {
            const riv = makeMesh(`front_strap_rivet_${si}_${ri}`, rivetGeo, matBrass);
            riv.position.set(rxFrac * W, sy, L.shieldFrontZ + 0.021 * S);
            riv.scale.set(1, 1, 0.65);
            animGroup.add(riv);
        }
    }

    const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.036 * S],
        [0.036 * S, 0.036 * S], [0.036 * S, 0.095 * S], [0, 0.095 * S]
    ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const cornerConfigs = [
        { tag: 'tl', x: -L.halfW * 0.94, y: L.halfH * 0.70, rz: -Math.PI * 0.5 },
        { tag: 'tr', x: L.halfW * 0.94, y: L.halfH * 0.70, rz: Math.PI },
        { tag: 'bl', x: -L.halfW * 0.74, y: -L.halfH * 0.96, rz: 0 },
        { tag: 'br', x: L.halfW * 0.74, y: -L.halfH * 0.96, rz: Math.PI * 0.5 }
    ];
    for (const c of cornerConfigs) {
        const cm = makeMesh(`corner_plate_${c.tag}`, cornerGeo, matBrass);
        cm.position.set(c.x, c.y, L.shieldFrontZ + 0.018 * S);
        cm.rotation.z = c.rz;
        animGroup.add(cm);
    }
    cornerGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.14 * W, -0.028 * S], [0.14 * W, -0.028 * S],
        [0.18 * W, 0.014 * S], [0, 0.048 * S], [-0.18 * W, 0.014 * S]
    ], 0.076 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    const crownMesh = markNamedPart(makeMesh('top_crest_plate', crownGeo, matBrass));
    crownMesh.position.set(0, L.halfH - 0.012 * S, L.shieldCenterZ + 0.006 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const shoeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.halfW * 0.66, -0.022 * S], [L.halfW * 0.66, -0.022 * S],
        [L.halfW * 0.72, 0.036 * S], [-L.halfW * 0.72, 0.036 * S]
    ], 0.078 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const shoeMesh = markNamedPart(makeMesh('bot_iron_shoe', shoeGeo, matIron));
    shoeMesh.position.set(0, -L.halfH + 0.008 * S, L.shieldCenterZ + 0.004 * S);
    animGroup.add(shoeMesh);
    shoeGeo.dispose();

    if (L.hasIronSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.024 * S, 0.004 * S], [0.026 * S, 0.022 * S],
            [0.018 * S, 0.032 * S], [0.011 * S, 0.095 * S], [0, 0.125 * S]
        ], 8), 0.16);
        for (const sx of [-1, 1]) {
            const sp = makeMesh(`bot_ground_spike_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matIron);
            sp.position.set(sx * L.halfW * 0.44, -L.halfH + 0.006 * S, L.shieldCenterZ + 0.004 * S);
            sp.rotation.x = Math.PI;
            animGroup.add(sp);
        }
        const finial = makeMesh('top_finial_spike', spikeGeo, matBrass);
        finial.position.set(0, L.halfH + 0.012 * S, L.shieldCenterZ + 0.006 * S);
        finial.scale.set(0.85, 0.82, 0.85);
        animGroup.add(finial);
        spikeGeo.dispose();
    }

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rBoss, Math.sin(a) * L.rBoss]);
    }
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.026 * S, 0.007 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.15);
    const flangeMesh = markNamedPart(makeMesh('umbo_flange', flangeGeo, matBrass));
    flangeMesh.position.set(0, L.bossY, L.shieldFrontZ + 0.016 * S);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const br = makeMesh(`umbo_rivet_${i}`, rivetGeo, matIron);
        br.position.set(Math.cos(a) * L.rBoss * 0.82, L.bossY + Math.sin(a) * L.rBoss * 0.82, L.shieldFrontZ + 0.031 * S);
        br.scale.set(0.85, 0.85, 0.6);
        animGroup.add(br);
    }

    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 0.68, 0.004 * S], [L.rBoss * 0.64, 0.026 * S],
        [L.rBoss * 0.48, 0.052 * S], [L.rBoss * 0.30, 0.064 * S], [0, 0.066 * S]
    ], 16), 0.14);
    const domeMesh = markNamedPart(makeMesh('umbo_dome', domeGeo, matIron));
    domeMesh.position.set(0, L.bossY, L.shieldFrontZ + 0.022 * S);
    domeMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 0.36, 0.002 * S], [L.rBoss * 0.34, 0.016 * S],
        [L.rBoss * 0.24, 0.020 * S], [0, 0.018 * S]
    ], 12), 0.14);
    const bezelMesh = makeMesh('umbo_gem_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, L.bossY, L.shieldFrontZ + 0.076 * S);
    bezelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const bossApexZ = L.shieldFrontZ + 0.098 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, bossApexZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBoss * 0.28, 0)));
    const gemMesh = makeMesh('shield_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1, 1, 0.62);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const plaquePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        plaquePts.push([Math.cos(a) * L.rCrest, Math.sin(a) * L.rCrest]);
    }
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.020 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.12);
    const plaqueMesh = markNamedPart(makeMesh('heraldry_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.crestY, L.shieldFrontZ + 0.014 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = pal.cloth;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r - 12, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(cx - 44, cy - 36, 88, 92);
        ctx2d.fillRect(cx - 58, cy - 72, 26, 44);
        ctx2d.fillRect(cx - 13, cy - 82, 26, 54);
        ctx2d.fillRect(cx + 32, cy - 72, 26, 44);
        ctx2d.fillStyle = pal.woodDark;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + 56, 22, Math.PI, 0);
        ctx2d.lineTo(cx + 22, cy + 56);
        ctx2d.lineTo(cx - 22, cy + 56);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - 22);
        ctx2d.lineTo(cx + 18, cy + 4);
        ctx2d.lineTo(cx, cy + 28);
        ctx2d.lineTo(cx - 18, cy + 4);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18, clipCircle: true });
    const decalDiam = L.rCrest * 1.66;
    mountSurfaceDecal('shield_heraldry_decal', plaqueMesh, crestMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const battenW = W * 0.78;
    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenW, 0.056 * S, 0.032 * S, 0.008 * S, 2, 2.35), 0.08);
    for (const [bi, by] of [0.24 * H, -0.24 * H].entries()) {
        const bat = markNamedPart(makeMesh(`rear_batten_${bi === 0 ? 'top' : 'bot'}`, battenGeo, matWoodAlt));
        bat.position.set(0, by, L.shieldBackZ - 0.008 * S);
        animGroup.add(bat);
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`rear_batten_rivet_${bi}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
            bolt.position.set(sx * battenW * 0.38, by, L.shieldBackZ - 0.025 * S);
            bolt.scale.set(1.1, 1.1, 0.65);
            animGroup.add(bolt);
        }
    }
    battenGeo.dispose();

    const gripBarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.gripLen * 0.5], [L.rGrip * 1.18, -L.gripLen * 0.5],
        [L.rGrip * 1.22, -L.gripLen * 0.42], [L.rGrip * 0.96, -L.gripLen * 0.25],
        [L.rGrip * 1.06, 0], [L.rGrip * 0.96, L.gripLen * 0.25],
        [L.rGrip * 1.22, L.gripLen * 0.42], [L.rGrip * 1.18, L.gripLen * 0.5],
        [0, L.gripLen * 0.5]
    ], 12), 0.10);
    const gripBar = markNamedPart(makeMesh('shield_grip_bar', gripBarGeo, matWoodDark));
    gripBar.position.set(0, 0, 0);
    animGroup.add(gripBar);
    gripBarGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripLen * 0.36, L.gripLen * 0.36, {
        turns: 4.5, samples: 40, thickness: 0.0045 * S, width: 0.018 * S, embed: 0.001 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('shield_grip_wrap', gripWrapGeo, matLeather);
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.030 * S, L.shieldBackZ + 0.022 * S, 0.006 * S, 2, 2.4), 0.14);
    for (const [ki, sy] of [-1, 1].entries()) {
        const brk = markNamedPart(makeMesh(`grip_bracket_${ki === 0 ? 'bot' : 'top'}`, bracketGeo, matIron));
        brk.position.set(0, sy * (L.gripLen * 0.5 + 0.006 * S), (L.shieldBackZ + 0.010 * S) * 0.5);
        animGroup.add(brk);
        const cap = makeMesh(`grip_bracket_rivet_${ki}`, rivetGeo, matBrass);
        cap.position.set(0, sy * (L.gripLen * 0.5 + 0.006 * S), -0.008 * S);
        animGroup.add(cap);
    }
    bracketGeo.dispose();

    const padW = W * 0.34;
    const padH = H * 0.24;
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW, padH, 0.032 * S, 0.012 * S, 2, 2.3), 0.06);
    const padMesh = markNamedPart(makeMesh('rear_arm_pad', padGeo, matLeather));
    padMesh.position.set(-W * 0.20, 0, L.shieldBackZ - 0.010 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.042 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.14);
    for (const [si, sx] of [-W * 0.13, -W * 0.27].entries()) {
        const strapGeo = makeTaperedTube([
            [sx, 0.105 * S, L.shieldBackZ + 0.006 * S],
            [sx, 0.075 * S, 0.004 * S],
            [sx, 0, -0.018 * S],
            [sx, -0.075 * S, 0.004 * S],
            [sx, -0.105 * S, L.shieldBackZ + 0.006 * S]
        ], 0.014 * S, 14, 8, { profile: 'strap', aspect: 0.35, normalHint: [1, 0, 0] });
        const strapMesh = markNamedPart(makeMesh(`rear_arm_strap_${si}`, strapGeo, matLeather));
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const bkl = makeMesh(`rear_strap_buckle_${si}`, buckleGeo, matBrass);
        bkl.position.set(sx, 0, -0.020 * S);
        animGroup.add(bkl);
    }
    buckleGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const tasselRing = makeMesh('rear_tassel_ring', ringGeo, matBrass);
    tasselRing.position.set(0, -L.gripLen * 0.5 - 0.028 * S, 0.014 * S);
    animGroup.add(tasselRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.gripLen * 0.5 - 0.036 * S, 0.014 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('shield_tassel', [
        [0, 0, 0], [0.006 * S, -0.060 * S, -0.008 * S], [0.010 * S, -0.125 * S, -0.012 * S]
    ], [0.015 * S, 0.022 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-32, 32], z: [-32, 32] } });
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, bossApexZ + 0.025 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}