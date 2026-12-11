// Asset: foam_ear_plugs | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Sub-Category: tray_kit_boardgame

export const meta = {
    id: 'foam_ear_plugs',
    name: 'Foam Ear Plugs',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_ear_protection', 'safety_gear'],
    sceneTags: ['earplugs', 'foam', 'safety', 'hearing_protection', 'loot', 'pickup', 'kit', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plugLengthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.04 },
        hasSafetyCord: { type: 'boolean', group: 'structure', default: true },
        hasSpareFlangePair: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hi-Vis Corded Foam Kit',
            values: { rarity: 'epic', accentColor: '', plugLengthRatio: 1.0, hasSafetyCord: true, hasSpareFlangePair: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Basic Uncorded Pair',
            values: { rarity: 'common', accentColor: '', plugLengthRatio: 0.86, hasSafetyCord: false, hasSpareFlangePair: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deluxe Range Master Case',
            values: { rarity: 'legendary', accentColor: '', plugLengthRatio: 1.18, hasSafetyCord: true, hasSpareFlangePair: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Tactical Kit',
            values: { rarity: 'epic', accentColor: '#00E5FF', plugLengthRatio: 1.04, hasSafetyCord: true, hasSpareFlangePair: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cordless Dual-Pack Case',
            values: { rarity: 'rare', accentColor: '#FF3B6B', plugLengthRatio: 1.10, hasSafetyCord: false, hasSpareFlangePair: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_hearing_earmuffs', 'safety_goggles_case', 'first_aid_medkit_pouch', 'industrial_hard_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, makeSkinnedTube, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, inferPropVfxRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plugLengthRatio = clamp(options.plugLengthRatio, 0.82, 1.22, 1.0);
    const hasSafetyCord = options.hasSafetyCord !== undefined ? Boolean(options.hasSafetyCord) : true;
    const hasSpareFlangePair = options.hasSpareFlangePair !== undefined ? Boolean(options.hasSpareFlangePair) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, plugLengthRatio, hasSafetyCord, hasSpareFlangePair, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { foam: '#FF9E2C', foamAlt: '#E2C285', cord: '#2F6FD6', caseBody: '#525964', liner: '#2E333B', metal: '#B8C4D0', glow: '#00E5FF' },
        rare: { foam: '#FF3B6B', foamAlt: '#00E5FF', cord: '#2F6FD6', caseBody: '#2F6FD6', liner: '#2E333B', metal: '#B8C4D0', glow: '#00E5FF' },
        epic: { foam: '#FF6B2B', foamAlt: '#56A846', cord: '#2F6FD6', caseBody: '#3A414A', liner: '#242930', metal: '#D4A24C', glow: '#00E5FF' },
        legendary: { foam: '#FF3B6B', foamAlt: '#D4A24C', cord: '#C93B4B', caseBody: '#2E333B', liner: '#1F2329', metal: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const foamHex = resolveHex(accentColor, pal.foam);

    const L = strictLayout({
        S,
        plugLengthRatio,
        hasSafetyCord,
        hasSpareFlangePair,
        caseW: 0.36 * S,
        caseH: 0.088 * S,
        caseD: 0.25 * S,
        wallBorder: 0.024 * S,
        recessDepth: 0.036 * S,
        lidThick: 0.024 * S,
        rPlugBase: 0.038 * S,
        rPlugWaist: 0.029 * S,
        rPlugDome: 0.036 * S,
        plugLen: 0.128 * S * plugLengthRatio,
        rStem: 0.012 * S,
        rCord: 0.0055 * S,
        rSpareFlange: 0.024 * S,
        spareLen: 0.078 * S,
        hingeY: 0.084 * S,
        hingeZ: -0.122 * S
    });

    const matFoam = makeMat('mat_foam_primary', 'organic_skin', {
        color: foamHex,
        roughness: 0.84,
        metalness: 0.02,
        aoMode: 'warm',
        microKind: 'rubber',
        normalScale: 0.45
    });
    const matFoamAlt = makeMat('mat_foam_secondary', 'cloth_accent', {
        color: pal.foamAlt,
        roughness: 0.72,
        metalness: 0.04,
        aoMode: 'warm',
        microKind: 'rubber',
        normalScale: 0.35
    });
    const matCord = makeMat('mat_safety_cord', 'secondary_trim', {
        color: pal.cord,
        roughness: 0.44,
        metalness: 0.06,
        microKind: 'rubber'
    });
    const matCase = makeMat('mat_case_shell', 'primary_surface', {
        color: pal.caseBody,
        roughness: 0.38,
        metalness: 0.14,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matLiner = makeMat('mat_case_liner', 'cloth_accent', {
        color: pal.liner,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_case_hardware', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matWindow = makeMat('mat_case_window', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.12,
        metalness: 0.15,
        transparent: true,
        opacity: 0.42,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matGlow = makeMat('mat_nrr_beacon', 'emissive_core', {
        color: pal.glow,
        roughness: 0.18,
        metalness: 0.08,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.32,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matDecalBadge = makeCanvasDecal('mat_decal_nrr_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 12;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(22, 22, w - 44, 58);
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NRR 33 dB', w * 0.5, 52, w - 60);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ACOUSTIC FOAM', w * 0.5, h * 0.56, w - 50);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('HEARING SHIELD PRO', w * 0.5, h * 0.78, w - 50);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const fHex = rHex(applied.accentColor, p.foam);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_foam_primary) matByName.mat_foam_primary.color.set(fHex);
        if (matByName.mat_foam_secondary) matByName.mat_foam_secondary.color.set(p.foamAlt);
        if (matByName.mat_safety_cord) matByName.mat_safety_cord.color.set(p.cord);
        if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.caseBody);
        if (matByName.mat_case_hardware) matByName.mat_case_hardware.color.set(p.metal);
        if (matByName.mat_nrr_beacon) {
            matByName.mat_nrr_beacon.color.set(gHex);
            setDayEmissive(matByName.mat_nrr_beacon, gHex, 0.32);
            setNightEmissive(matByName.mat_nrr_beacon, gHex, 1.45);
        }
    });

    // 1. Primary Hard-Shell Acoustic Case Base & Recessed Foam Cradle
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.88, 0.016 * S, L.caseD * 0.84, 0.006 * S, 2, 2.3));
    const footMesh = markNamedPart(makeMesh('case_foot_plinth', footGeo, matMetal));
    footMesh.position.set(0, 0.008 * S, 0);
    animGroup.add(footMesh);

    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.caseW, L.caseH, L.caseD,
        L.wallBorder, L.recessDepth, 0.009 * S,
        { upAxis: '+y' }
    ));
    const trayMesh = markNamedPart(makeMesh('case_tray_base', trayGeo, matCase));
    trayMesh.position.set(0, 0.010 * S + L.caseH * 0.5, 0);
    animGroup.add(trayMesh);

    const floorY = 0.010 * S + L.caseH - L.recessDepth;
    const innerW = L.caseW - L.wallBorder * 2.15;
    const innerD = L.caseD - L.wallBorder * 2.15;

    const linerGeo = makeRoundedBox(innerW, 0.012 * S, innerD, 0.004 * S, 2, 2.2);
    const linerMesh = markNamedPart(makeMesh('case_velvet_liner', linerGeo, matLiner));
    linerMesh.position.set(0, floorY + 0.004 * S, 0);
    animGroup.add(linerMesh);

    // Center divider rib inside tray
    const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, innerD * 0.82, 0.004 * S, 2, 2.2));
    const dividerMesh = makeMesh('case_cavity_divider', dividerGeo, matLiner);
    dividerMesh.position.set(0, floorY + 0.012 * S, 0.006 * S);
    animGroup.add(dividerMesh);

    // Front clasp & side carabiner lug
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.028 * S, 0.020 * S, 0.005 * S, 2, 2.3));
    const latchMesh = markNamedPart(makeMesh('case_front_latch', latchGeo, matMetal));
    latchMesh.position.set(0, 0.010 * S + L.caseH * 0.58, L.caseD * 0.5 + 0.004 * S);
    animGroup.add(latchMesh);

    const beaconGeo = makeRoundedBox(0.048 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.2);
    const beaconMesh = markNamedPart(makeMesh('case_nrr_led_strip', beaconGeo, matGlow));
    beaconMesh.position.set(0, 0.010 * S + L.caseH * 0.58, L.caseD * 0.5 + 0.011 * S);
    animGroup.add(beaconMesh);

    // Asymmetric Carabiner Belt Loop on Left Flank (+X)
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.056 * S, 0.006 * S, 2, 2.3));
    const lugMesh = markNamedPart(makeMesh('case_belt_loop_lug', lugGeo, matMetal));
    lugMesh.position.set(L.caseW * 0.5 + 0.008 * S, 0.010 * S + L.caseH * 0.52, -0.015 * S);
    animGroup.add(lugMesh);

    const ringPts = [
        [L.caseW * 0.5 + 0.014 * S, 0.010 * S + L.caseH * 0.52, -0.034 * S],
        [L.caseW * 0.5 + 0.042 * S, 0.010 * S + L.caseH * 0.52, -0.028 * S],
        [L.caseW * 0.5 + 0.046 * S, 0.010 * S + L.caseH * 0.52, 0.004 * S],
        [L.caseW * 0.5 + 0.014 * S, 0.010 * S + L.caseH * 0.52, 0.010 * S]
    ];
    const dRingGeo = makeTaperedTube(ringPts, 0.0055 * S, 10, 8);
    const dRingMesh = makeMesh('case_carabiner_dring', dRingGeo, matMetal);
    animGroup.add(dRingMesh);

    // 2. Hinged Lid Assembly (Zeroed Rest Pose on lid_pivot + open preview in lid_offset)
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        axes: ['x'],
        limitsDeg: { x: [-115, 0] }
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', {
        rot: [-1.12, 0, 0],
        pos: [0, 0, 0]
    });

    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.2));
    for (const [idx, kx] of [[-0.095 * S, 0.095 * S]].flat().entries()) {
        const knuckle = makeMesh(`case_hinge_knuckle_${idx + 1}`, knuckleGeo, matMetal);
        knuckle.position.set(kx, 0, 0);
        lidOffset.add(knuckle);
    }

    const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.98, L.lidThick, L.caseD * 0.96, 0.008 * S, 2, 2.35));
    const lidShellMesh = markNamedPart(makeMesh('case_lid_shell', lidShellGeo, matCase));
    lidShellMesh.position.set(0, L.lidThick * 0.45, L.caseD * 0.48);
    lidOffset.add(lidShellMesh);

    const lidWindowGeo = makeRoundedBox(L.caseW * 0.52, L.lidThick * 0.45, L.caseD * 0.46, 0.004 * S, 1, 2.1);
    const lidWindowMesh = makeMesh('case_lid_window', lidWindowGeo, matWindow, false);
    lidWindowMesh.position.set(-0.042 * S, L.lidThick * 0.82, L.caseD * 0.48);
    lidOffset.add(lidWindowMesh);

    mountSurfaceDecal('case_lid_nrr_decal', lidShellMesh, matDecalBadge, [0.076 * S, 0.076 * S], {
        face: '+y',
        shape: 'rect',
        surfaceOffset: 0.0045,
        offsetUV: [0.092 * S, 0],
        conformToSurface: 'auto',
        parent: lidOffset
    });

    // 3. Sculpted Bell-Contoured Polyurethane Foam Ear Plugs (Hero Pair)
    // Watertight closed lathe profile: flared T-bell base -> ergonomic acoustic waist -> tapered bullet dome
    const plugLathePts = [
        [0, 0],
        [L.rPlugBase, 0],
        [L.rPlugBase * 1.04, L.plugLen * 0.08],
        [L.rPlugBase * 0.92, L.plugLen * 0.16],
        [L.rPlugWaist, L.plugLen * 0.30],
        [L.rPlugWaist * 1.06, L.plugLen * 0.46],
        [L.rPlugDome, L.plugLen * 0.68],
        [L.rPlugDome * 0.86, L.plugLen * 0.86],
        [L.rPlugDome * 0.52, L.plugLen * 0.96],
        [0, L.plugLen]
    ];
    const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile(plugLathePts, 20));

    // Acoustic expansion ring ribs around each foam plug waist
    const ringBandGeo = makeLatheProfile([
        [0, L.plugLen * 0.34],
        [L.rPlugWaist * 1.08, L.plugLen * 0.34],
        [L.rPlugWaist * 1.12, L.plugLen * 0.39],
        [L.rPlugWaist * 1.08, L.plugLen * 0.43],
        [0, L.plugLen * 0.43]
    ], 16);

    // Stem ferrule at base of each foam plug
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rStem, -0.018 * S],
        [L.rStem * 1.15, -0.004 * S],
        [L.rStem * 1.25, 0.008 * S],
        [0, 0.008 * S]
    ], 12));

    // Left Hero Foam Plug (nestled angled inside left tray bay)
    const plugLeftGroup = makeOffsetGroup(animGroup, 'foam_plug_l_offset', {
        rot: [Math.PI * 0.44, -0.18, 0.12],
        pos: [-0.076 * S, floorY + 0.032 * S, -0.036 * S]
    });
    const plugLeftMesh = markNamedPart(makeMesh('foam_earplug_body_l', plugGeo, matFoam));
    const plugLeftBand = makeMesh('foam_earplug_rib_l', ringBandGeo, matFoamAlt);
    const plugLeftStem = markNamedPart(makeMesh('foam_earplug_stem_l', stemGeo, matMetal));
    plugLeftGroup.add(plugLeftMesh, plugLeftBand, plugLeftStem);

    // Right Hero Foam Plug (hero display posture tilted upward on right bay)
    const plugRightGroup = makeOffsetGroup(animGroup, 'foam_plug_r_offset', {
        rot: [Math.PI * 0.34, 0.22, -0.14],
        pos: [0.068 * S, floorY + 0.038 * S, -0.032 * S]
    });
    const plugRightMesh = markNamedPart(makeMesh('foam_earplug_body_r', plugGeo, matFoam));
    const plugRightBand = makeMesh('foam_earplug_rib_r', ringBandGeo, matFoamAlt);
    const plugRightStem = markNamedPart(makeMesh('foam_earplug_stem_r', stemGeo, matMetal));
    plugRightGroup.add(plugRightMesh, plugRightBand, plugRightStem);

    // 4. Optional Braided Vinyl Safety Cord & Skinned Tassel Loop
    if (L.hasSafetyCord) {
        const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [0, floorY + 0.026 * S, -0.044 * S], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 25], y: [-25, 25], z: [-20, 20] }
        });
        const cordPts = [
            [-0.076 * S, 0.004 * S, 0.002 * S],
            [-0.058 * S, 0.002 * S, 0.048 * S],
            [-0.024 * S, 0.006 * S, 0.078 * S],
            [0.018 * S, 0.008 * S, 0.076 * S],
            [0.056 * S, 0.004 * S, 0.044 * S],
            [0.068 * S, 0.008 * S, 0.006 * S]
        ];
        makeSkinnedTube('safety_cord_skinned', cordPts, L.rCord, matCord, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            radialSeg: 8,
            tubularSeg: 18
        });

        const cinchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.2));
        const cinchMesh = markNamedPart(makeMesh('safety_cord_cinch_bead', cinchGeo, matGlow));
        cinchMesh.position.set(-0.004 * S, floorY + 0.032 * S, 0.032 * S);
        animGroup.add(cinchMesh);
    }

    // 5. Optional Triple-Flange Reusable Silicone Spare Earplugs in Front Compartment
    if (L.hasSpareFlangePair) {
        const spareFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rStem * 0.95, 0],
            [L.rStem * 0.95, L.spareLen * 0.22],
            [L.rSpareFlange * 1.05, L.spareLen * 0.30],
            [L.rStem * 0.85, L.spareLen * 0.42],
            [L.rSpareFlange * 0.90, L.spareLen * 0.54],
            [L.rStem * 0.78, L.spareLen * 0.66],
            [L.rSpareFlange * 0.74, L.spareLen * 0.78],
            [L.rSpareFlange * 0.42, L.spareLen * 0.94],
            [0, L.spareLen]
        ], 16));

        for (const [idx, sx] of [[-0.088 * S, 0.088 * S]].flat().entries()) {
            const sideTag = idx === 0 ? 'l' : 'r';
            const spareHolder = makeOffsetGroup(animGroup, `spare_flange_${sideTag}_offset`, {
                rot: [Math.PI * 0.48, idx === 0 ? 0.28 : -0.28, 0],
                pos: [sx, floorY + 0.024 * S, 0.048 * S]
            });
            const spareMesh = markNamedPart(makeMesh(`spare_flange_plug_${sideTag}`, spareFlangeGeo, matFoamAlt));
            spareHolder.add(spareMesh);
        }
    }

    // 6. Standard Socket & Physics Collider
    addSocket('pickup_center', animGroup, [0, L.caseH * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, {
        name: 'col_foam_ear_plugs_case',
        type: 'box',
        parentNode: animGroup,
        layer: 'pickup'
    });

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