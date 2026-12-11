// Asset: variable_zoom_sniper_scope | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Tactical variable-zoom rifle optic with articulated zoom throw lever, 3-axis turrets, cantilever rail mount, and optional sunshade + flip-up cap.

export const meta = {
    id: 'variable_zoom_sniper_scope',
    name: 'Variable Zoom Sniper Scope',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_optic', 'variable_zoom', 'illuminated_reticle'],
    sceneTags: ['scope', 'sniper', 'optic', 'tactical', 'scifi', 'military', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'desert_fde', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        objectiveRadius: { type: 'number', group: 'proportion', default: 0.052, min: 0.040, max: 0.066, step: 0.004 },
        hasSunshade: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical 4-24x Marksman', values: { colorway: 'tactical_slate', accentColor: '', tubeLength: 0.44, objectiveRadius: 0.052, hasSunshade: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact LPVO Scout', values: { colorway: 'tactical_slate', accentColor: '', tubeLength: 0.34, objectiveRadius: 0.040, hasSunshade: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Desert Long-Range 5-25x', values: { colorway: 'desert_fde', accentColor: '', tubeLength: 0.56, objectiveRadius: 0.066, hasSunshade: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ops Illuminated', values: { colorway: 'tactical_slate', accentColor: '#00E5FF', tubeLength: 0.46, objectiveRadius: 0.056, hasSunshade: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Recon Stripped', values: { colorway: 'arctic_ops', accentColor: '#FF9E2C', tubeLength: 0.40, objectiveRadius: 0.048, hasSunshade: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_sniper_rifle', 'reflex_red_dot_sight', 'laser_rangefinder_module', 'ammunition_crate_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'desert_fde', 'arctic_ops'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeLength = clamp(options.tubeLength, 0.34, 0.56, 0.44);
    const objectiveRadius = clamp(options.objectiveRadius, 0.040, 0.066, 0.052);
    const hasSunshade = options.hasSunshade !== undefined ? Boolean(options.hasSunshade) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.82, 1.22, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeLength, objectiveRadius, hasSunshade, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_slate: { body: '#3A414A', mount: '#2E343C', grip: '#23272E', metal: '#9AA6B4', brass: '#D4A24C', lens: '#38D6E8', glow: '#FF3B4E' },
        desert_fde: { body: '#B5986E', mount: '#8F7652', grip: '#3A3229', metal: '#7D766B', brass: '#D9A74A', lens: '#52D8B0', glow: '#FF9E2C' },
        arctic_ops: { body: '#D8E2EC', mount: '#7A8694', grip: '#2B323C', metal: '#B8C4D0', brass: '#C89B46', lens: '#58C4FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = tubeLength * 0.5 * S;
    const rObj = objectiveRadius * S;
    const rTube = 0.025 * S;
    const rOcular = Math.max(0.031 * S, rObj * 0.68);
    const railH = 0.036 * S;
    const centerY = railH + Math.max(rObj, rOcular) + 0.022 * S;
    const sunshadeLen = hasSunshade ? 0.095 * S : 0;

    const L = strictLayout({
        S,
        halfL,
        rObj,
        rTube,
        rOcular,
        railH,
        centerY,
        saddleW: rTube * 2.75,
        saddleH: rTube * 2.65,
        saddleD: 0.072 * S,
        rTurret: 0.024 * S,
        turretH: 0.040 * S,
        zoomRingZ: -halfL * 0.42,
        frontRingZ: halfL * 0.34,
        rearRingZ: -halfL * 0.24,
        railLen: halfL * 1.18,
        railW: 0.044 * S,
        objFrontZ: halfL,
        sunshadeLen,
        sunshadeFrontZ: halfL + sunshadeLen,
        topRailY: centerY + rTube + 0.024 * S
    });

    const matBody = makeMat('mat_scope_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matMount = makeMat('mat_scope_mount', 'primary_surface', {
        color: pal.mount, roughness: 0.52, metalness: 0.32, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_scope_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_scope_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_scope_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBaffle = makeMat('mat_scope_baffle', 'secondary_trim', {
        color: '#171B21', roughness: 0.90, metalness: 0.02
    });
    const matLens = makeMat('mat_scope_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.08, metalness: 0.28,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_scope_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
        if (matByName.mat_scope_mount) matByName.mat_scope_mount.color.set(p.mount);
        if (matByName.mat_scope_grip) matByName.mat_scope_grip.color.set(p.grip);
        if (matByName.mat_scope_metal) matByName.mat_scope_metal.color.set(p.metal);
        if (matByName.mat_scope_brass) matByName.mat_scope_brass.color.set(p.brass);
        if (matByName.mat_scope_lens) matByName.mat_scope_lens.color.set(p.lens);
        if (matByName.mat_scope_glow) {
            matByName.mat_scope_glow.color.set(g);
            setDayEmissive(matByName.mat_scope_glow, g, 0.28);
            setNightEmissive(matByName.mat_scope_glow, g, 1.45);
        }
    });

    // 1. Primary Optical Tube (Lathe along +Y rotated +90 deg X -> +Z objective, -Z ocular)
    const mainTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.halfL + 0.016 * S],
        [L.rOcular * 0.80, -L.halfL + 0.016 * S],
        [L.rOcular * 0.86, -L.halfL],
        [L.rOcular * 1.04, -L.halfL + 0.006 * S],
        [L.rOcular * 1.04, -L.halfL + 0.056 * S],
        [L.rOcular * 0.94, -L.halfL + 0.072 * S],
        [L.rTube * 1.12, L.zoomRingZ - 0.022 * S],
        [L.rTube, L.zoomRingZ + 0.022 * S],
        [L.rTube, L.halfL * 0.42],
        [L.rTube * 1.18, L.halfL * 0.56],
        [L.rObj * 0.98, L.halfL * 0.78],
        [L.rObj * 1.05, L.halfL - 0.012 * S],
        [L.rObj * 1.05, L.halfL],
        [L.rObj * 0.88, L.halfL],
        [L.rObj * 0.84, L.halfL - 0.022 * S],
        [0, L.halfL - 0.022 * S]
    ], 24), 0.10);
    const mainTube = markNamedPart(makeMesh('scope_main_tube', mainTubeGeo, matBody));
    mainTube.rotation.x = Math.PI * 0.5;
    mainTube.position.set(0, L.centerY, 0);
    animGroup.add(mainTube);
    mainTubeGeo.dispose();

    // Rear Fast-Focus Diopter Knurled Collar
    const diopterGeo = makeLatheProfile([
        [0, -L.halfL - 0.008 * S],
        [L.rOcular * 0.90, -L.halfL - 0.008 * S],
        [L.rOcular * 1.12, -L.halfL - 0.002 * S],
        [L.rOcular * 1.12, -L.halfL + 0.026 * S],
        [L.rOcular * 0.96, -L.halfL + 0.030 * S],
        [0, -L.halfL + 0.030 * S]
    ], 20);
    const diopterRing = markNamedPart(makeMesh('scope_diopter_ring', diopterGeo, matGrip));
    diopterRing.rotation.x = Math.PI * 0.5;
    diopterRing.position.set(0, L.centerY, 0);
    animGroup.add(diopterRing);
    diopterGeo.dispose();

    // Front Objective Accent Bezel Collar
    const objCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.halfL - 0.026 * S],
        [L.rObj * 1.02, L.halfL - 0.026 * S],
        [L.rObj * 1.10, L.halfL - 0.020 * S],
        [L.rObj * 1.10, L.halfL - 0.004 * S],
        [L.rObj * 1.00, L.halfL],
        [0, L.halfL]
    ], 22), 0.12);
    const objCollar = makeMesh('scope_objective_bezel', objCollarGeo, matMetal);
    objCollar.rotation.x = Math.PI * 0.5;
    objCollar.position.set(0, L.centerY, 0);
    animGroup.add(objCollar);
    objCollarGeo.dispose();

    // Inner Ocular & Objective Optical Baffles + Multi-Coated Sapphire Lenses
    const rearBaffleGeo = makeLatheProfile([
        [0, -L.halfL + 0.002 * S],
        [L.rOcular * 0.80, -L.halfL + 0.002 * S],
        [L.rOcular * 0.80, -L.halfL + 0.012 * S],
        [0, -L.halfL + 0.012 * S]
    ], 18);
    const rearBaffle = makeMesh('scope_ocular_baffle', rearBaffleGeo, matBaffle);
    rearBaffle.rotation.x = Math.PI * 0.5;
    rearBaffle.position.set(0, L.centerY, 0);
    animGroup.add(rearBaffle);
    rearBaffleGeo.dispose();

    const reticleMat = makeCanvasDecal('mat_scope_reticle', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131A';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.40, cy); ctx2d.lineTo(cx - w * 0.05, cy);
        ctx2d.moveTo(cx + w * 0.05, cy); ctx2d.lineTo(cx + w * 0.40, cy);
        ctx2d.moveTo(cx, cy - h * 0.40); ctx2d.lineTo(cx, cy - h * 0.05);
        ctx2d.moveTo(cx, cy + h * 0.05); ctx2d.lineTo(cx, cy + h * 0.40);
        ctx2d.stroke();
        for (let i = 1; i <= 4; i++) {
            const d = i * w * 0.075;
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(cx - d - 2, cy - 8, 4, 16);
            ctx2d.fillRect(cx + d - 2, cy - 8, 4, 16);
            ctx2d.fillRect(cx - 8, cy + d - 2, 16, 4);
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const reticleSize = L.rOcular * 1.38;
    mountSurfaceDecal('scope_reticle_decal', rearBaffle, reticleMat, [reticleSize, reticleSize], {
        face: '-z', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });

    const ocularLensGeo = makeLatheProfile([
        [0, -L.halfL - 0.011 * S],
        [L.rOcular * 0.48, -L.halfL - 0.008 * S],
        [L.rOcular * 0.78, -L.halfL - 0.002 * S],
        [0, -L.halfL - 0.002 * S]
    ], 18);
    const ocularLens = markNamedPart(makeMesh('scope_ocular_lens', ocularLensGeo, matLens, false));
    ocularLens.rotation.x = Math.PI * 0.5;
    ocularLens.position.set(0, L.centerY, 0);
    animGroup.add(ocularLens);
    ocularLensGeo.dispose();

    const frontBaffleGeo = makeLatheProfile([
        [0, L.halfL - 0.020 * S],
        [L.rObj * 0.84, L.halfL - 0.020 * S],
        [L.rObj * 0.84, L.halfL - 0.012 * S],
        [0, L.halfL - 0.012 * S]
    ], 20);
    const frontBaffle = makeMesh('scope_objective_baffle', frontBaffleGeo, matBaffle);
    frontBaffle.rotation.x = Math.PI * 0.5;
    frontBaffle.position.set(0, L.centerY, 0);
    animGroup.add(frontBaffle);
    frontBaffleGeo.dispose();

    const objLensGeo = makeLatheProfile([
        [0, L.halfL - 0.006 * S],
        [L.rObj * 0.84, L.halfL - 0.006 * S],
        [L.rObj * 0.55, L.halfL + 0.004 * S],
        [0, L.halfL + 0.007 * S]
    ], 20);
    const objLens = markNamedPart(makeMesh('scope_objective_lens', objLensGeo, matLens, false));
    objLens.rotation.x = Math.PI * 0.5;
    objLens.position.set(0, L.centerY, 0);
    animGroup.add(objLens);
    objLensGeo.dispose();

    // 2. Central Turret Saddle Housing
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW, L.saddleH, L.saddleD, 0.010 * S, 2, 2.5), 0.12);
    const saddle = markNamedPart(makeMesh('scope_saddle_block', saddleGeo, matBody));
    saddle.position.set(0, L.centerY, 0);
    animGroup.add(saddle);
    saddleGeo.dispose();

    const saddleTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW * 1.06, L.saddleH * 0.34, L.saddleD * 0.82, 0.006 * S, 2, 2.4), 0.10);
    const saddleTrim = makeMesh('scope_saddle_band', saddleTrimGeo, matMount);
    saddleTrim.position.set(0, L.centerY, 0);
    animGroup.add(saddleTrim);
    saddleTrimGeo.dispose();

    // 3. Articulated Variable Zoom Magnification Ring + Asymmetric Throw Lever
    const zoomPivot = markNamedPart(mountPivotAtLocal('zoom_ring_pivot', animGroup, [0, L.centerY, L.zoomRingZ], {
        role: 'dial_rotary', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-90, 90] }
    }));
    const zoomCollarGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rTube * 1.24, -0.022 * S],
        [L.rTube * 1.48, -0.016 * S],
        [L.rTube * 1.48, 0.016 * S],
        [L.rTube * 1.24, 0.022 * S],
        [0, 0.022 * S]
    ], 20);
    const zoomCollar = makeMesh('scope_zoom_collar', zoomCollarGeo, matGrip);
    zoomCollar.rotation.x = Math.PI * 0.5;
    zoomPivot.add(zoomCollar);
    zoomCollarGeo.dispose();

    const zoomBrassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.017 * S],
        [L.rTube * 1.38, 0.017 * S],
        [L.rTube * 1.42, 0.024 * S],
        [L.rTube * 1.18, 0.026 * S],
        [0, 0.026 * S]
    ], 18), 0.12);
    const zoomBrass = makeMesh('scope_zoom_index_ring', zoomBrassGeo, matBrass);
    zoomBrass.rotation.x = Math.PI * 0.5;
    zoomPivot.add(zoomBrass);
    zoomBrassGeo.dispose();

    const gripLugGeo = makeRoundedBox(0.008 * S, 0.008 * S, 0.028 * S, 0.0025 * S, 1, 2.4);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const lug = makeMesh(`scope_zoom_lug_${i + 1}`, gripLugGeo, matMetal);
        const rLug = L.rTube * 1.46;
        lug.position.set(Math.cos(ang) * rLug, Math.sin(ang) * rLug, 0);
        lug.rotation.z = ang;
        zoomPivot.add(lug);
    }
    gripLugGeo.dispose();

    // Asymmetric Throw Lever (45 deg upper-left for strong heroic silhouette)
    const leverAng = Math.PI * 0.28;
    const leverLen = 0.044 * S;
    const leverBaseR = L.rTube * 1.32;
    const leverEndX = Math.cos(leverAng) * (leverBaseR + leverLen);
    const leverEndY = Math.sin(leverAng) * (leverBaseR + leverLen);
    const leverGeo = makeTaperedTube([
        [Math.cos(leverAng) * leverBaseR, Math.sin(leverAng) * leverBaseR, 0],
        [leverEndX, leverEndY, 0]
    ], [0.008 * S, 0.006 * S], 6, 8, { profile: 'round' });
    zoomPivot.add(markNamedPart(makeMesh('scope_zoom_throw_lever', leverGeo, matMetal)));
    leverGeo.dispose();

    const leverKnobGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const leverKnob = makeMesh('scope_zoom_lever_knob', leverKnobGeo, matBrass);
    leverKnob.position.set(leverEndX, leverEndY, 0);
    zoomPivot.add(leverKnob);
    leverKnobGeo.dispose();

    // 4. Elevation Turret (+Y Top) — Articulated Rotary Joint
    const elevPivot = markNamedPart(mountPivotAtLocal('elevation_turret_pivot', animGroup, [0, L.centerY + L.saddleH * 0.46, 0], {
        role: 'dial_rotary', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const elevBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rTurret * 1.08, -0.008 * S],
        [L.rTurret * 1.08, 0.008 * S],
        [L.rTurret * 0.94, 0.010 * S],
        [0, 0.010 * S]
    ], 18), 0.12);
    elevPivot.add(makeMesh('scope_elev_collar', elevBaseGeo, matBrass));
    elevBaseGeo.dispose();

    const elevDrumGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rTurret * 1.04, 0.008 * S],
        [L.rTurret * 1.04, L.turretH * 0.78],
        [L.rTurret * 0.96, L.turretH * 0.84],
        [0, L.turretH * 0.84]
    ], 20);
    elevPivot.add(makeMesh('scope_elev_drum', elevDrumGeo, matGrip));
    elevDrumGeo.dispose();

    const elevCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.turretH * 0.76],
        [L.rTurret * 0.98, L.turretH * 0.76],
        [L.rTurret * 0.92, L.turretH],
        [0, L.turretH]
    ], 18), 0.12);
    const elevCap = makeMesh('scope_elev_cap', elevCapGeo, matMetal);
    elevPivot.add(elevCap);
    elevCapGeo.dispose();

    const elevDecalMat = makeCanvasDecal('mat_scope_elev_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('UP', cx, cy - 22, w * 0.62);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('0.1 MRAD', cx, cy + 28, w * 0.72);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });
    const elevDecalSize = L.rTurret * 1.56;
    mountSurfaceDecal('scope_elev_cap_decal', elevCap, elevDecalMat, [elevDecalSize, elevDecalSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: elevPivot
    });

    // 5. Windage Turret (-X Right Side) — Articulated Rotary Joint
    const windPivot = markNamedPart(mountPivotAtLocal('windage_turret_pivot', animGroup, [-L.saddleW * 0.46, L.centerY, 0], {
        role: 'dial_rotary', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-180, 180] }
    }));
    const windCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rTurret * 0.98, -0.008 * S],
        [L.rTurret * 0.98, 0.008 * S],
        [L.rTurret * 0.86, 0.010 * S],
        [0, 0.010 * S]
    ], 16), 0.12);
    const windCollar = makeMesh('scope_wind_collar', windCollarGeo, matBrass);
    windCollar.rotation.z = Math.PI * 0.5;
    windPivot.add(windCollar);
    windCollarGeo.dispose();

    const windDrumGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rTurret * 0.94, 0.008 * S],
        [L.rTurret * 0.94, L.turretH * 0.72],
        [L.rTurret * 0.86, L.turretH * 0.82],
        [0, L.turretH * 0.82]
    ], 18);
    const windDrum = makeMesh('scope_wind_drum', windDrumGeo, matGrip);
    windDrum.rotation.z = Math.PI * 0.5;
    windPivot.add(windDrum);
    windDrumGeo.dispose();

    const windCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.turretH * 0.72],
        [L.rTurret * 0.88, L.turretH * 0.72],
        [L.rTurret * 0.82, L.turretH * 0.90],
        [0, L.turretH * 0.90]
    ], 16), 0.12);
    const windCap = makeMesh('scope_wind_cap', windCapGeo, matMetal);
    windCap.rotation.z = Math.PI * 0.5;
    windPivot.add(windCap);
    windCapGeo.dispose();

    const windDecalMat = makeCanvasDecal('mat_scope_wind_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#9AA6B4';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('R', cx, cy - 18, w * 0.60);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('WINDAGE', cx, cy + 30, w * 0.72);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });
    const windDecalSize = L.rTurret * 1.40;
    mountSurfaceDecal('scope_wind_cap_decal', windCap, windDecalMat, [windDecalSize, windDecalSize], {
        face: '-x', shape: 'circle', surfaceOffset: 0.003 * S, parent: windPivot
    });

    // 6. Left Parallax & Reticle Illumination Dial (+X Left Side)
    const paraBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S],
        [L.rTurret * 0.96, -0.006 * S],
        [L.rTurret * 0.96, 0.016 * S],
        [L.rTurret * 0.78, 0.018 * S],
        [L.rTurret * 0.78, 0.030 * S],
        [L.rTurret * 0.68, 0.034 * S],
        [0, 0.034 * S]
    ], 18), 0.12);
    const paraDial = markNamedPart(makeMesh('scope_parallax_dial', paraBaseGeo, matMount));
    paraDial.rotation.z = -Math.PI * 0.5;
    paraDial.position.set(L.saddleW * 0.46, L.centerY, 0);
    animGroup.add(paraDial);
    paraBaseGeo.dispose();

    const paraLedGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    const paraLed = makeMesh('scope_illumination_led', paraLedGeo, matGlow, false);
    paraLed.position.set(L.saddleW * 0.46 + 0.034 * S, L.centerY, 0);
    animGroup.add(paraLed);
    paraLedGeo.dispose();

    // Night-Mode Tritium Witness Pips on Saddle Shoulders
    const pipGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const elevPip = makeMesh('scope_elev_index_pip', pipGeo, matGlow, false);
    elevPip.position.set(0, L.centerY + L.saddleH * 0.50, -L.saddleD * 0.34);
    animGroup.add(elevPip);
    const zoomPip = makeMesh('scope_zoom_index_pip', pipGeo, matGlow, false);
    zoomPip.position.set(0, L.centerY + L.rTube * 1.18, L.zoomRingZ + 0.030 * S);
    animGroup.add(zoomPip);
    pipGeo.dispose();

    // 7. Cantilever Picatinny Rail Mount & Dual Scope Rings (Anchored at y = 0)
    const rHalfL = L.railLen * 0.5;
    const basePts = [
        [-rHalfL, 0],
        [rHalfL, 0],
        [rHalfL + 0.018 * S, L.railH * 0.48],
        [rHalfL + 0.008 * S, L.railH],
        [-rHalfL + 0.010 * S, L.railH],
        [-rHalfL - 0.006 * S, L.railH * 0.42]
    ];
    const railBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(basePts, L.railW, 0.004 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.12);
    const railBase = markNamedPart(makeMesh('scope_rail_base', railBaseGeo, matMount));
    railBase.position.set(0, 0, 0.014 * S);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    // Recessed Side Lightening Pockets on Cantilever Base (+X / -X)
    const pocketGeoL = makeRecessedPanel(0.008 * S, L.railH * 0.56, L.railLen * 0.46, 0.005 * S, 0.004 * S, 0.002 * S, { upAxis: '+x' });
    const pocketL = makeMesh('scope_rail_pocket_l', pocketGeoL, matBody);
    pocketL.position.set(L.railW * 0.50, L.railH * 0.52, 0.014 * S);
    animGroup.add(pocketL);
    pocketGeoL.dispose();

    const pocketGeoR = makeRecessedPanel(0.008 * S, L.railH * 0.56, L.railLen * 0.46, 0.005 * S, 0.004 * S, 0.002 * S, { upAxis: '-x' });
    const pocketR = makeMesh('scope_rail_pocket_r', pocketGeoR, matBody);
    pocketR.position.set(-L.railW * 0.50, L.railH * 0.52, 0.014 * S);
    animGroup.add(pocketR);
    pocketGeoR.dispose();

    // Spec Plate Decal on +X Rail Base Flank
    const specPlateMat = makeCanvasDecal('mat_scope_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV 4-24x56', w * 0.5, h * 0.5, w * 0.86);
    }, { width: 256, height: 64, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('scope_spec_plate_decal', pocketL, specPlateMat, [L.railLen * 0.38, L.railH * 0.38], {
        face: '+x', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Twin Quick-Detach (QD) Throw Latches on +X Rail Side
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.036 * S, 0.004 * S, 2, 2.5), 0.12);
    const latchPinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.018 * S, 8);
    for (const [idx, zPos] of [[1, L.rearRingZ], [2, L.frontRingZ]]) {
        const latch = makeMesh(`scope_qd_latch_${idx}`, latchGeo, matMetal);
        latch.position.set(L.railW * 0.54, L.railH * 0.36, zPos);
        animGroup.add(latch);
        const pin = makeMesh(`scope_qd_pin_${idx}`, latchPinGeo, matBrass);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(L.railW * 0.56, L.railH * 0.36, zPos - 0.010 * S);
        animGroup.add(pin);
    }
    latchGeo.dispose();
    latchPinGeo.dispose();

    // Twin Heavy Scope Ring Clamps + Riser Pillars + 8 Chunky Hex Bolts
    const riserH = L.centerY - L.railH + 0.008 * S;
    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 2.15, riserH, 0.036 * S, 0.006 * S, 2, 2.4), 0.10);
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rTube * 1.16, -0.018 * S],
        [L.rTube * 1.38, -0.014 * S],
        [L.rTube * 1.38, 0.014 * S],
        [L.rTube * 1.16, 0.018 * S],
        [0, 0.018 * S]
    ], 20), 0.12);
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 3.10, 0.016 * S, 0.034 * S, 0.004 * S, 2, 2.4), 0.10);
    const boltGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.014 * S, 6);

    for (const [tag, zRing] of [['front', L.frontRingZ], ['rear', L.rearRingZ]]) {
        const riser = markNamedPart(makeMesh(`scope_ring_riser_${tag}`, riserGeo, matMount));
        riser.position.set(0, L.railH + riserH * 0.5 - 0.006 * S, zRing);
        animGroup.add(riser);

        const ring = markNamedPart(makeMesh(`scope_ring_clamp_${tag}`, ringGeo, matMount));
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, L.centerY, zRing);
        animGroup.add(ring);

        const flange = makeMesh(`scope_ring_flange_${tag}`, flangeGeo, matMetal);
        flange.position.set(0, L.centerY + 0.002 * S, zRing);
        animGroup.add(flange);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bolt = makeMesh(`scope_ring_bolt_${tag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
                bolt.position.set(sx * L.rTube * 1.34, L.centerY + 0.011 * S, zRing + sz * 0.009 * S);
                animGroup.add(bolt);
            }
        }
    }
    riserGeo.dispose();
    ringGeo.dispose();
    flangeGeo.dispose();
    boltGeo.dispose();

    // Top Piggyback Micro-Rail on Front Scope Ring
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.010 * S, 0.044 * S, 0.0025 * S, 1, 2.4), 0.10);
    const topRail = markNamedPart(makeMesh('scope_top_piggyback_rail', topRailGeo, matMetal));
    topRail.position.set(0, L.centerY + L.rTube * 1.38 + 0.002 * S, L.frontRingZ);
    animGroup.add(topRail);
    topRailGeo.dispose();

    // 8. Conditional Structure: Extended Sunshade Hood + Honeycomb Bezel + Hinged Flip-Up Cap
    if (hasSunshade) {
        const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.objFrontZ - 0.010 * S],
            [L.rObj * 0.90, L.objFrontZ - 0.010 * S],
            [L.rObj * 1.07, L.objFrontZ - 0.004 * S],
            [L.rObj * 1.07, L.sunshadeFrontZ - 0.008 * S],
            [L.rObj * 1.12, L.sunshadeFrontZ - 0.004 * S],
            [L.rObj * 1.12, L.sunshadeFrontZ],
            [L.rObj * 0.94, L.sunshadeFrontZ],
            [L.rObj * 0.90, L.objFrontZ + 0.006 * S],
            [0, L.objFrontZ + 0.006 * S]
        ], 24), 0.10);
        const sunshade = markNamedPart(makeMesh('scope_sunshade_hood', shadeGeo, matBody));
        sunshade.rotation.x = Math.PI * 0.5;
        sunshade.position.set(0, L.centerY, 0);
        animGroup.add(sunshade);
        shadeGeo.dispose();

        // Anti-Glare Ribbed Ring on Sunshade
        const shadeRibGeo = makeLatheProfile([
            [0, L.objFrontZ + L.sunshadeLen * 0.42],
            [L.rObj * 1.04, L.objFrontZ + L.sunshadeLen * 0.42],
            [L.rObj * 1.13, L.objFrontZ + L.sunshadeLen * 0.46],
            [L.rObj * 1.13, L.objFrontZ + L.sunshadeLen * 0.56],
            [L.rObj * 1.04, L.objFrontZ + L.sunshadeLen * 0.60],
            [0, L.objFrontZ + L.sunshadeLen * 0.60]
        ], 22);
        const shadeRib = makeMesh('scope_sunshade_grip_band', shadeRibGeo, matGrip);
        shadeRib.rotation.x = Math.PI * 0.5;
        shadeRib.position.set(0, L.centerY, 0);
        animGroup.add(shadeRib);
        shadeRibGeo.dispose();

        // Hinged Flip-Up Objective Lens Cap (Zeroed Pivot + Open Preview Offset)
        const hingeY = L.centerY + L.rObj * 1.14;
        const hingeZ = L.sunshadeFrontZ - 0.008 * S;
        const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.4), 0.10);
        const hingeKnuckle = makeMesh('scope_cap_hinge_base', hingeKnuckleGeo, matMetal);
        hingeKnuckle.position.set(0, hingeY - 0.004 * S, hingeZ);
        animGroup.add(hingeKnuckle);
        hingeKnuckleGeo.dispose();

        const lensCapPivot = markNamedPart(mountPivotAtLocal('lens_cap_pivot', animGroup, [0, hingeY, hingeZ], {
            role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 125] }, defaultOpenRatio: 0.88
        }));
        const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', { rot: [1.92, 0, 0] });

        const capDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S],
            [L.rObj * 1.08, -0.006 * S],
            [L.rObj * 1.12, 0.004 * S],
            [L.rObj * 0.96, 0.010 * S],
            [0, 0.010 * S]
        ], 20), 0.10);
        const capDisc = markNamedPart(makeMesh('scope_flip_lens_cap', capDiscGeo, matGrip));
        capDisc.rotation.x = Math.PI * 0.5;
        capDisc.position.set(0, -L.rObj * 1.14, 0.008 * S);
        lensCapOffset.add(capDisc);
        capDiscGeo.dispose();

        const capTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4), 0.12);
        const capTab = makeMesh('scope_flip_cap_tab', capTabGeo, matBrass);
        capTab.position.set(0, -L.rObj * 2.26, 0.010 * S);
        lensCapOffset.add(capTab);
        capTabGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('optic_rail', animGroup, [0, L.topRailY, L.frontRingZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_scope_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}