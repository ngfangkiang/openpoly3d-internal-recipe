// Asset: magic_genie_lamp | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Sculpted brass genie lamp with hinged finial lid, arabesque filigree medallions, optional velvet cushion & spiraling spirit wisp.

export const meta = {
    id: 'magic_genie_lamp',
    name: 'Magic Genie Lamp',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'interactive_relic', 'magic_summoner'],
    sceneTags: ['genie', 'lamp', 'magic', 'relic', 'arabian', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: ['arabian'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spoutLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasGenieWisp: { type: 'boolean', group: 'structure', default: true },
        hasVelvetCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sultan Golden Lamp',
            values: { rarity: 'legendary', accentColor: '', spoutLength: 1.0, hasGenieWisp: true, hasVelvetCushion: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Traveler Brass Lamp',
            values: { rarity: 'rare', accentColor: '', spoutLength: 0.84, hasGenieWisp: false, hasVelvetCushion: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Imperial Wish Relic',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', spoutLength: 1.20, hasGenieWisp: true, hasVelvetCushion: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Awakened Midnight Djinn',
            values: { rarity: 'epic', accentColor: '#00E5FF', spoutLength: 1.06, hasGenieWisp: true, hasVelvetCushion: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bazaar Djinn Lamp',
            values: { rarity: 'epic', accentColor: '#FF9E2C', spoutLength: 1.12, hasGenieWisp: true, hasVelvetCushion: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arabian_flying_carpet', 'stylized_treasure_chest', 'golden_elixir_flask', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, makeVolumetricShellPair,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spoutLength = clamp(options.spoutLength, 0.82, 1.24, 1.0);
    const hasGenieWisp = options.hasGenieWisp !== undefined ? Boolean(options.hasGenieWisp) : true;
    const hasVelvetCushion = options.hasVelvetCushion !== undefined ? Boolean(options.hasVelvetCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, spoutLength, hasGenieWisp, hasVelvetCushion, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'mage_chibi'
    });

    const PALETTES = {
        rare: { brass: '#B8C4D0', bronze: '#4A5568', hardware: '#DCE6F0', velvet: '#27467B', gem: '#00E5FF', wisp: '#00E5FF' },
        epic: { brass: '#C98A4B', bronze: '#5A3620', hardware: '#E8B872', velvet: '#4A246B', gem: '#B56BFF', wisp: '#7C5CFF' },
        legendary: { brass: '#DCA63E', bronze: '#63411F', hardware: '#F5D276', velvet: '#7D1E38', gem: '#00E5FF', wisp: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.wisp);

    const cushionH = hasVelvetCushion ? 0.068 * S : 0;
    const baseY = hasVelvetCushion ? cushionH - 0.008 * S : 0;
    const footH = 0.056 * S;
    const bellyH = 0.132 * S;
    const bellyBotY = baseY + footH - 0.012 * S;
    const bellyCenterY = bellyBotY + bellyH * 0.50;
    const neckBotY = bellyBotY + bellyH - 0.008 * S;
    const neckTopY = neckBotY + 0.032 * S;
    const rFoot = 0.088 * S;
    const rBelly = 0.106 * S;
    const bodyStretchZ = 1.38;
    const rNeck = 0.044 * S;
    const spoutReachZ = (0.245 * spoutLength) * S;
    const spoutTipY = bellyCenterY + 0.092 * S;

    const L = strictLayout({
        S, spoutLength, cushionH, baseY, footH, bellyH, bellyBotY, bellyCenterY,
        neckBotY, neckTopY, rFoot, rBelly, bodyStretchZ, rNeck,
        spoutReachZ, spoutTipY,
        lidHingeY: neckTopY + 0.004 * S,
        lidHingeZ: -rNeck * 0.96,
        cushionW: 0.34 * S,
        cushionD: 0.36 * S
    });

    const matBrass = makeMat('mat_lamp_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matBronze = makeMat('mat_lamp_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.62,
        weathering: 'subtle'
    });
    const matHardware = makeMat('mat_lamp_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_lamp_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_lamp_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matWispCore = makeMat('mat_genie_wisp_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matWispHalo = makeMat('mat_genie_wisp_halo', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.44 : 0.28,
        side: THREE.FrontSide, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_lamp_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#2A1A10';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        for (let k = 0; k < 2; k++) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(k * Math.PI * 0.25);
            const s = rad * 0.54;
            ctx.strokeRect(-s, -s, s * 2, s * 2);
            ctx.restore();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.wisp);
        if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
        if (matByName.mat_lamp_bronze) matByName.mat_lamp_bronze.color.set(p.bronze);
        if (matByName.mat_lamp_hardware) matByName.mat_lamp_hardware.color.set(p.hardware);
        if (matByName.mat_lamp_velvet) matByName.mat_lamp_velvet.color.set(p.velvet);
        if (matByName.mat_lamp_gem) {
            matByName.mat_lamp_gem.color.set(g);
            setDayEmissive(matByName.mat_lamp_gem, g, 0.32);
            setNightEmissive(matByName.mat_lamp_gem, g, 1.35);
        }
        if (matByName.mat_genie_wisp_core) {
            matByName.mat_genie_wisp_core.color.set(g);
            setDayEmissive(matByName.mat_genie_wisp_core, g, 0.42);
            setNightEmissive(matByName.mat_genie_wisp_core, g, 1.50);
        }
        if (matByName.mat_genie_wisp_halo) {
            matByName.mat_genie_wisp_halo.color.set(g);
            setDayEmissive(matByName.mat_genie_wisp_halo, g, 0.22);
            setNightEmissive(matByName.mat_genie_wisp_halo, g, 0.95);
        }
    });

    const solidColliderTargets = [];

    if (hasVelvetCushion) {
        const cushionGeo = makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.026 * S, 3, 2.35);
        const cushionMesh = markNamedPart(makeMesh('lamp_velvet_cushion', cushionGeo, matVelvet));
        cushionMesh.position.set(0, L.cushionH * 0.5, 0);
        animGroup.add(cushionMesh);
        solidColliderTargets.push(cushionMesh);
        cushionGeo.dispose();

        const pipingPts = [];
        const pSeg = 20;
        for (let i = 0; i <= pSeg; i++) {
            const a = (i / pSeg) * Math.PI * 2;
            const c = Math.cos(a), s = Math.sin(a);
            const sx = Math.sign(c) * Math.pow(Math.abs(c), 0.72) * (L.cushionW * 0.505);
            const sz = Math.sign(s) * Math.pow(Math.abs(s), 0.72) * (L.cushionD * 0.505);
            pipingPts.push([sx, L.cushionH * 0.50, sz]);
        }
        const pipingGeo = makeTaperedTube(pipingPts, 0.008 * S, 24, 6, { closed: true });
        animGroup.add(makeMesh('lamp_cushion_piping', pipingGeo, matHardware));
        pipingGeo.dispose();

        const tasselGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0.004 * S], [0.013 * S, 0.022 * S], [0.007 * S, 0.032 * S], [0, 0.036 * S]
        ], 10);
        const cx = L.cushionW * 0.48, cz = L.cushionD * 0.48;
        for (const [ti, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, -1, -1], [4, 1, -1]]) {
            const tassel = makeMesh(`lamp_cushion_tassel_${ti}`, tasselGeo, matHardware);
            tassel.position.set(sx * cx, 0.006 * S, sz * cz);
            tassel.rotation.set(sz * 0.35, 0, -sx * 0.35);
            animGroup.add(tassel);
        }
        tasselGeo.dispose();
    }

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseY],
        [L.rFoot, L.baseY],
        [L.rFoot * 1.02, L.baseY + 0.010 * S],
        [L.rFoot * 0.88, L.baseY + 0.020 * S],
        [L.rFoot * 0.58, L.baseY + 0.034 * S],
        [L.rFoot * 0.44, L.baseY + L.footH],
        [0, L.baseY + L.footH]
    ], 20, [1.0, 1.0, 1.12]));
    const footMesh = markNamedPart(makeMesh('lamp_pedestal_foot', footGeo, matBrass));
    animGroup.add(footMesh);
    solidColliderTargets.push(footMesh);
    footGeo.dispose();

    const footTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.82, L.baseY + 0.014 * S],
        [L.rFoot * 0.96, L.baseY + 0.018 * S],
        [L.rFoot * 0.94, L.baseY + 0.026 * S],
        [L.rFoot * 0.76, L.baseY + 0.028 * S]
    ], 20, [1.0, 1.0, 1.12]));
    animGroup.add(makeMesh('lamp_foot_trim_ring', footTrimGeo, matBronze));
    footTrimGeo.dispose();

    const stemRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.40, L.baseY + L.footH - 0.016 * S],
        [L.rFoot * 0.56, L.baseY + L.footH - 0.010 * S],
        [L.rFoot * 0.56, L.baseY + L.footH + 0.004 * S],
        [L.rFoot * 0.42, L.baseY + L.footH + 0.008 * S]
    ], 16, [1.0, 1.0, 1.12]));
    animGroup.add(makeMesh('lamp_pedestal_stem', stemRingGeo, matHardware));
    stemRingGeo.dispose();

    const bellyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bellyBotY],
        [L.rFoot * 0.48, L.bellyBotY],
        [L.rBelly * 0.82, L.bellyBotY + L.bellyH * 0.22],
        [L.rBelly, L.bellyBotY + L.bellyH * 0.50],
        [L.rBelly * 0.94, L.bellyBotY + L.bellyH * 0.72],
        [L.rBelly * 0.68, L.bellyBotY + L.bellyH * 0.92],
        [L.rNeck * 0.96, L.bellyBotY + L.bellyH],
        [0, L.bellyBotY + L.bellyH]
    ], 24, [1.0, 1.0, L.bodyStretchZ]));
    const bellyMesh = markNamedPart(makeMesh('lamp_vessel_body', bellyGeo, matBrass));
    animGroup.add(bellyMesh);
    solidColliderTargets.push(bellyMesh);
    bellyGeo.dispose();

    const girdleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBelly * 0.96, L.bellyCenterY - 0.012 * S],
        [L.rBelly * 1.06, L.bellyCenterY - 0.008 * S],
        [L.rBelly * 1.06, L.bellyCenterY + 0.008 * S],
        [L.rBelly * 0.96, L.bellyCenterY + 0.012 * S]
    ], 24, [1.0, 1.0, L.bodyStretchZ]));
    animGroup.add(makeMesh('lamp_belly_girdle', girdleGeo, matBronze));
    girdleGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.neckBotY],
        [L.rNeck * 1.18, L.neckBotY],
        [L.rNeck * 1.06, L.neckBotY + 0.016 * S],
        [L.rNeck * 1.24, L.neckTopY - 0.004 * S],
        [L.rNeck * 1.24, L.neckTopY + 0.004 * S],
        [L.rNeck * 0.82, L.neckTopY + 0.004 * S],
        [0, L.neckTopY - 0.006 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('lamp_neck_collar', neckCollarGeo, matHardware)));
    neckCollarGeo.dispose();

    const spoutPts = [
        [0, L.bellyCenterY + 0.006 * S, L.rBelly * L.bodyStretchZ * 0.65],
        [0, L.bellyCenterY + 0.014 * S, L.rBelly * L.bodyStretchZ * 1.02],
        [0, L.bellyCenterY + 0.036 * S, L.spoutReachZ * 0.72],
        [0, L.bellyCenterY + 0.068 * S, L.spoutReachZ * 0.92],
        [0, L.spoutTipY, L.spoutReachZ]
    ];
    const spoutRadii = [0.046 * S, 0.034 * S, 0.024 * S, 0.019 * S, 0.022 * S];
    const spoutGeo = bakeConvexEdgeHighlight(makeTaperedTube(spoutPts, spoutRadii, 16, 14, { normalHint: [0, 1, 0] }));
    const spoutMesh = markNamedPart(makeMesh('lamp_spout_neck', spoutGeo, matBrass));
    animGroup.add(spoutMesh);
    solidColliderTargets.push(spoutMesh);
    spoutGeo.dispose();

    const spoutLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.014 * S, -0.014 * S],
        [0.026 * S, -0.006 * S],
        [0.030 * S, 0.006 * S],
        [0.022 * S, 0.010 * S],
        [0.014 * S, 0.004 * S]
    ], 14));
    const spoutLip = makeMesh('lamp_spout_lip', spoutLipGeo, matHardware);
    spoutLip.position.set(0, L.spoutTipY, L.spoutReachZ);
    spoutLip.rotation.x = 0.72;
    animGroup.add(spoutLip);
    spoutLipGeo.dispose();

    const throatGeo = makeLatheProfile([
        [0, -0.006 * S], [0.015 * S, -0.006 * S], [0.015 * S, 0.004 * S], [0, 0.006 * S]
    ], 12);
    const throatMesh = makeMesh('lamp_spout_throat', throatGeo, matWispCore, false);
    throatMesh.position.set(0, L.spoutTipY + 0.002 * S, L.spoutReachZ + 0.002 * S);
    throatMesh.rotation.x = 0.72;
    animGroup.add(throatMesh);
    throatGeo.dispose();

    const handlePts = [
        [0, L.neckTopY - 0.014 * S, -L.rNeck * 0.78],
        [0, L.neckTopY + 0.042 * S, -L.rBelly * L.bodyStretchZ * 0.88],
        [0, L.neckTopY + 0.024 * S, -L.rBelly * L.bodyStretchZ * 1.48],
        [0, L.bellyCenterY + 0.018 * S, -L.rBelly * L.bodyStretchZ * 1.56],
        [0, L.bellyCenterY - 0.028 * S, -L.rBelly * L.bodyStretchZ * 1.24],
        [0, L.bellyCenterY - 0.016 * S, -L.rBelly * L.bodyStretchZ * 0.74]
    ];
    const handleRadii = [0.011 * S, 0.014 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.012 * S];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, handleRadii, 20, 10, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.35 }));
    const handleMesh = markNamedPart(makeMesh('lamp_handle_scroll', handleGeo, matBronze));
    animGroup.add(handleMesh);
    solidColliderTargets.push(handleMesh);
    handleGeo.dispose();

    const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.036 * S, 0.008 * S, 2, 2.3));
    const thumbRest = makeMesh('lamp_handle_thumbrest', thumbRestGeo, matHardware);
    thumbRest.position.set(0, L.neckTopY + 0.048 * S, -L.rBelly * L.bodyStretchZ * 1.12);
    thumbRest.rotation.x = -0.35;
    animGroup.add(thumbRest);
    thumbRestGeo.dispose();

    const hingeKnuckleGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    const hingeKnuckle = makeMesh('lamp_lid_hinge_knuckle', hingeKnuckleGeo, matBronze);
    hingeKnuckle.position.set(0, L.lidHingeY, L.lidHingeZ);
    animGroup.add(hingeKnuckle);
    hingeKnuckleGeo.dispose();

    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'hinge_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-75, 0] },
        defaultOpenRatio: nightMode ? 0.35 : 0
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [nightMode ? -0.45 : 0, 0, 0] });

    const lidCenterZ = -L.lidHingeZ;
    const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.14, 0],
        [L.rNeck * 1.08, 0.014 * S],
        [L.rNeck * 0.72, 0.034 * S],
        [L.rNeck * 0.34, 0.052 * S],
        [L.rNeck * 0.16, 0.064 * S],
        [0, 0.068 * S]
    ], 18));
    const lidDome = markNamedPart(makeMesh('lamp_lid_dome', lidDomeGeo, matBrass));
    lidDome.position.set(0, 0, lidCenterZ);
    lidOffset.add(lidDome);
    lidDomeGeo.dispose();

    const finialBezelGeo = makeLatheProfile([
        [0, 0.060 * S], [0.015 * S, 0.062 * S], [0.017 * S, 0.072 * S], [0.011 * S, 0.075 * S], [0, 0.070 * S]
    ], 10);
    const finialBezel = makeMesh('lamp_lid_finial_bezel', finialBezelGeo, matHardware);
    finialBezel.position.set(0, 0, lidCenterZ);
    lidOffset.add(finialBezel);
    finialBezelGeo.dispose();

    const finialGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    const finialGem = markNamedPart(makeMesh('lamp_lid_finial_gem', finialGemGeo, matGem, false));
    finialGem.position.set(0, 0.082 * S, lidCenterZ);
    finialGem.scale.set(0.9, 1.35, 0.9);
    lidOffset.add(finialGem);
    finialGemGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.058 * S, 0.058 * S, 0.006 * S, 2, 2.3));
    for (const [side, sgn, face] of [['l', 1, '+x'], ['r', -1, '-x']]) {
        const med = markNamedPart(makeMesh(`lamp_medallion_bezel_${side}`, medGeo, matHardware));
        med.position.set(sgn * (L.rBelly - 0.001 * S), L.bellyCenterY, 0);
        animGroup.add(med);
        mountSurfaceDecal(`lamp_crest_decal_${side}`, med, matRuneDecal, [0.044 * S, 0.044 * S], {
            face, shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    medGeo.dispose();

    const collarGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
    const collarGem = makeMesh('lamp_spout_crest_gem', collarGemGeo, matGem, false);
    collarGem.position.set(0, L.bellyCenterY + 0.042 * S, L.rBelly * L.bodyStretchZ * 0.92);
    collarGem.scale.set(1.0, 1.25, 0.72);
    animGroup.add(collarGem);
    collarGemGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
        const sx = Math.cos(a) * L.rBelly * 1.05;
        const sz = Math.sin(a) * L.rBelly * L.bodyStretchZ * 1.05;
        const stud = makeMesh(`lamp_girdle_stud_${i + 1}`, studGeo, matHardware);
        stud.position.set(sx, L.bellyCenterY, sz);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.spoutTipY + 0.016 * S, L.spoutReachZ + 0.010 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    });

    if (hasGenieWisp) {
        const wispPts = [
            [0, -0.010 * S, -0.006 * S],
            [0.018 * S, 0.032 * S, 0.016 * S],
            [-0.026 * S, 0.082 * S, -0.008 * S],
            [0.024 * S, 0.132 * S, -0.032 * S],
            [-0.012 * S, 0.178 * S, -0.018 * S],
            [0.0, 0.214 * S, 0.0]
        ];
        const wispRadii = [0.009 * S, 0.016 * S, 0.024 * S, 0.028 * S, 0.018 * S, 0.005 * S];
        const wispGeo = makeTaperedTube(wispPts, wispRadii, 22, 10, { normalHint: [0, 0, 1] });
        const wispPair = makeVolumetricShellPair('lamp_genie_wisp', wispGeo, matWispCore, matWispHalo, {
            coreScale: 0.72, gltfSafeOpaqueCore: true
        });
        wispPair.coreMesh.userData.allowFloat = true;
        wispPair.haloMesh.userData.allowFloat = true;
        markNamedPart(wispPair.coreMesh);
        corePivot.add(wispPair.group);
        wispGeo.dispose();

        const orbGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 1));
        const orbPair = makeVolumetricShellPair('lamp_spirit_orb', orbGeo, matWispCore, matWispHalo, {
            coreScale: 0.68, gltfSafeOpaqueCore: true
        });
        orbPair.group.position.set(0, 0.228 * S, 0);
        orbPair.coreMesh.userData.allowFloat = true;
        orbPair.haloMesh.userData.allowFloat = true;
        corePivot.add(orbPair.group);
        orbGeo.dispose();

        const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0));
        for (const [mi, mx, my, mz, ms] of [
            [1, 0.046, 0.105, 0.022, 1.0],
            [2, -0.044, 0.158, -0.026, 0.85],
            [3, 0.028, 0.196, -0.034, 0.75]
        ]) {
            const mote = makeMesh(`lamp_magic_mote_${mi}`, moteGeo, matGem, false);
            mote.position.set(mx * S, my * S, mz * S);
            mote.scale.setScalar(ms);
            mote.userData.allowFloat = true;
            corePivot.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bellyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('spout_fx', animGroup, [0, L.spoutTipY, L.spoutReachZ], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider(solidColliderTargets, { name: 'col_lamp_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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