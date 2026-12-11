// Asset: planetary_core_sample_tube | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'planetary_core_sample_tube',
    name: 'Planetary Core Sample Tube',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'scifi_sample_canister'],
    sceneTags: ['scifi', 'space', 'geology', 'core', 'sample', 'tube', 'canister', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        biomeSample: { type: 'select', group: 'style', default: 'magma_basalt', options: ['magma_basalt', 'cryo_europa', 'xeno_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sampleFill: { type: 'number', group: 'proportion', default: 0.78, min: 0.45, max: 0.92, step: 0.05 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        hasCryoModule: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Core Sample', values: { biomeSample: 'magma_basalt', accentColor: '', sampleFill: 0.78, hasRollCage: true, hasCryoModule: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Vial Compact', values: { biomeSample: 'cryo_europa', accentColor: '', sampleFill: 0.50, hasRollCage: false, hasCryoModule: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Deep-Crust Survey Core', values: { biomeSample: 'xeno_emerald', accentColor: '', sampleFill: 0.92, hasRollCage: true, hasCryoModule: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Active Telemetry Night', values: { biomeSample: 'magma_basalt', accentColor: '#00E5FF', sampleFill: 0.82, hasRollCage: true, hasCryoModule: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unarmored Cryo Tube', values: { biomeSample: 'cryo_europa', accentColor: '#FF3B6B', sampleFill: 0.65, hasRollCage: false, hasCryoModule: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_drill_beacon', 'exoplanet_mineral_crate', 'cryo_sample_incubator', 'rover_core_scanner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const biomeSample = pick(options.biomeSample, ['magma_basalt', 'cryo_europa', 'xeno_emerald'], 'magma_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sampleFill = clamp(options.sampleFill, 0.45, 0.92, 0.78);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const hasCryoModule = options.hasCryoModule !== undefined ? Boolean(options.hasCryoModule) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ biomeSample, accentColor, sampleFill, hasRollCage, hasCryoModule, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        magma_basalt: {
            hull: '#E6ECEF', trim: '#3D4652', metal: '#B8C4D0', brass: '#D4A24C',
            crust: '#5C544E', mantle: '#7C4B36', inner: '#3D2622', glow: '#FF9E2C', code: 'MAG-07X'
        },
        cryo_europa: {
            hull: '#DCE8F2', trim: '#2E3B4E', metal: '#C2CFD9', brass: '#7FA8C9',
            crust: '#6E7D8C', mantle: '#4A6E8A', inner: '#274563', glow: '#00E5FF', code: 'ICE-04E'
        },
        xeno_emerald: {
            hull: '#E4EAE3', trim: '#333F3A', metal: '#A8B8B0', brass: '#C8A852',
            crust: '#4C5A52', mantle: '#35664C', inner: '#1F3E32', glow: '#38E888', code: 'XEN-11G'
        }
    };
    const pal = PALETTES[biomeSample] || PALETTES.magma_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.088 * S,
        rHexBumper: 0.098 * S,
        baseH: 0.082 * S,
        rGlass: 0.068 * S,
        glassH: 0.285 * S,
        rCore: 0.044 * S,
        topCapH: 0.078 * S,
        rTopCap: 0.086 * S,
        rGauge: 0.036 * S,
        rCageOrbit: 0.088 * S,
        coreBotY: 0.082 * S + 0.022 * S,
        coreMaxH: 0.285 * S - 0.044 * S,
        coreCenterY: 0.082 * S + 0.285 * S * 0.5,
        topCapBotY: 0.082 * S + 0.285 * S,
        topCapTopY: 0.082 * S + 0.285 * S + 0.078 * S,
        totalH: 0.082 * S + 0.285 * S + 0.078 * S + 0.055 * S
    });

    const matHull = makeMat('mat_hull_primary', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_rubber_bumper', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.03, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_metal_cage', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_brass_fitting', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_glass_tube', 'glass_clear', {
        color: '#D4F0FF', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matCrust = makeMat('mat_core_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matMantle = makeMat('mat_core_mantle', 'stone_mineral', {
        color: pal.mantle, roughness: 0.84, metalness: 0.04, microKind: 'stone'
    });
    const matInner = makeMat('mat_core_inner', 'stone_mineral', {
        color: pal.inner, roughness: 0.80, metalness: 0.06, microKind: 'stone'
    });
    const matGlow = makeMat('mat_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalScreen = makeCanvasDecal('decal_telemetry_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1721';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText(`CORE ${pal.code}`, 28, 56, w - 56);
        ctx.fillStyle = '#D8ECFF';
        ctx.font = 'bold 26px monospace';
        ctx.fillText(`FILL ${Math.round(sampleFill * 100)}%   4.8 BAR`, 28, 104, w - 56);
        const bars = [0.72, 0.94, 0.58, 0.86, 0.64, 0.90, 0.50, 0.78];
        for (let i = 0; i < bars.length; i++) {
            const bx = 30 + i * 56;
            const bh = Math.round(bars[i] * 86);
            ctx.fillStyle = i % 3 === 0 ? glowHex : '#4BA3E3';
            ctx.fillRect(bx, h - 26 - bh, 38, bh);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: true, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const decalGauge = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#18222C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 8 ? '#FF5252' : '#E2EEF8';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.68), cy + Math.sin(a) * (r * 0.68));
            ctx.lineTo(cx + Math.cos(a) * (r * 0.86), cy + Math.sin(a) * (r * 0.86));
            ctx.stroke();
        }
        ctx.fillStyle = '#D8ECFF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.52, r * 1.1);
        const needleAng = Math.PI * 0.75 + 0.66 * Math.PI * 1.5;
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(needleAng) * (r * 0.64), cy + Math.sin(needleAng) * (r * 0.64));
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, transparent: true, roughness: 0.18, metalness: 0.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.biomeSample] || PALETTES.magma_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hull_primary) matByName.mat_hull_primary.color.set(p.hull);
        if (matByName.mat_rubber_bumper) matByName.mat_rubber_bumper.color.set(p.trim);
        if (matByName.mat_metal_cage) matByName.mat_metal_cage.color.set(p.metal);
        if (matByName.mat_brass_fitting) matByName.mat_brass_fitting.color.set(p.brass);
        if (matByName.mat_core_crust) matByName.mat_core_crust.color.set(p.crust);
        if (matByName.mat_core_mantle) matByName.mat_core_mantle.color.set(p.mantle);
        if (matByName.mat_core_inner) matByName.mat_core_inner.color.set(p.inner);
        if (matByName.mat_core_glow) {
            matByName.mat_core_glow.color.set(g);
            setDayEmissive(matByName.mat_core_glow, g, 0.42);
            setNightEmissive(matByName.mat_core_glow, g, 1.45);
        }
    });

    const makeHexPts = (r) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 + Math.PI / 6;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    // Base rubber shock pad & stepped titanium containment base
    const footGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.88, 0], [L.rBase * 0.94, 0.014 * S],
        [L.rBase * 0.84, 0.018 * S], [0, 0.018 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('tube_base_foot_pad', footGeo, matRubber)));
    footGeo.dispose();

    const baseCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.012 * S], [L.rBase * 0.92, 0.012 * S], [L.rBase, 0.028 * S],
        [L.rBase, L.baseH * 0.78], [L.rGlass * 1.16, L.baseH],
        [L.rGlass * 0.86, L.baseH], [0, L.baseH * 0.92]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('tube_base_cap', baseCapGeo, matHull)));
    baseCapGeo.dispose();

    const baseFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGlass * 0.94, L.baseH - 0.012 * S], [L.rGlass * 1.18, L.baseH - 0.008 * S],
        [L.rGlass * 1.18, L.baseH + 0.014 * S], [L.rGlass * 0.94, L.baseH + 0.014 * S]
    ], 18));
    animGroup.add(makeMesh('tube_base_flange', baseFlangeGeo, matBrass));
    baseFlangeGeo.dispose();

    // Outer borosilicate containment glass cylinder
    const glassGeo = makeLatheProfile([
        [0, L.baseH * 0.88], [L.rGlass * 0.96, L.baseH * 0.88],
        [L.rGlass, L.baseH + 0.012 * S], [L.rGlass, L.topCapBotY - 0.012 * S],
        [L.rGlass * 0.96, L.topCapBotY + 0.012 * S], [0, L.topCapBotY + 0.012 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('tube_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Internal cryo-spindle clamps (grounding the rotating core column)
    const spindleBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH * 0.84], [L.rCore * 1.12, L.baseH * 0.84],
        [L.rCore * 1.06, L.coreBotY + 0.008 * S], [L.rCore * 0.55, L.coreBotY + 0.012 * S],
        [0, L.coreBotY + 0.012 * S]
    ], 14));
    animGroup.add(makeMesh('tube_spindle_bot', spindleBotGeo, matMetal));
    spindleBotGeo.dispose();

    const spindleTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topCapBotY + 0.014 * S], [L.rCore * 1.10, L.topCapBotY + 0.014 * S],
        [L.rCore * 0.98, L.topCapBotY - 0.024 * S], [L.rCore * 0.42, L.topCapBotY - 0.028 * S],
        [0, L.topCapBotY - 0.028 * S]
    ], 14));
    animGroup.add(makeMesh('tube_spindle_top', spindleTopGeo, matMetal));
    spindleTopGeo.dispose();

    // Stratified planetary core sample inside core_pivot
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 10, spinAxis: 'y' }
    });

    const coreH = L.coreMaxH * sampleFill;
    const coreHalfH = coreH * 0.5;
    const hInner = coreH * 0.34;
    const hMantle = coreH * 0.36;
    const hCrust = coreH * 0.30;

    // Central spindle pin connecting core to both end clamps when sampleFill < 1
    const pinGeo = makeLatheProfile([
        [0, -L.coreMaxH * 0.52], [0.009 * S, -L.coreMaxH * 0.52],
        [0.009 * S, L.coreMaxH * 0.52], [0, L.coreMaxH * 0.52]
    ], 10);
    corePivot.add(makeMesh('core_spindle_axis', pinGeo, matMetal));
    pinGeo.dispose();

    const innerGeo = makeFaceted(makeLatheProfile([
        [0, -coreHalfH], [L.rCore * 0.94, -coreHalfH],
        [L.rCore * 1.02, -coreHalfH + hInner * 0.5],
        [L.rCore * 0.96, -coreHalfH + hInner + 0.004 * S],
        [0, -coreHalfH + hInner + 0.004 * S]
    ], 12));
    corePivot.add(markNamedPart(makeMesh('core_stratum_inner', innerGeo, matInner)));
    innerGeo.dispose();

    const yMantleBot = -coreHalfH + hInner;
    const mantleGeo = makeFaceted(makeLatheProfile([
        [0, yMantleBot - 0.004 * S], [L.rCore * 0.98, yMantleBot - 0.004 * S],
        [L.rCore * 0.92, yMantleBot + hMantle * 0.45],
        [L.rCore * 1.00, yMantleBot + hMantle + 0.004 * S],
        [0, yMantleBot + hMantle + 0.004 * S]
    ], 12));
    corePivot.add(markNamedPart(makeMesh('core_stratum_mantle', mantleGeo, matMantle)));
    mantleGeo.dispose();

    const yCrustBot = yMantleBot + hMantle;
    const crustGeo = makeFaceted(makeLatheProfile([
        [0, yCrustBot - 0.004 * S], [L.rCore * 0.96, yCrustBot - 0.004 * S],
        [L.rCore * 0.90, yCrustBot + hCrust * 0.72],
        [L.rCore * 0.78, coreHalfH], [0, coreHalfH]
    ], 12));
    corePivot.add(markNamedPart(makeMesh('core_stratum_crust', crustGeo, matCrust)));
    crustGeo.dispose();

    // Glowing mineral veins & faceted crystal inclusions embedded in core strata
    const veinGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
    for (const [vi, ang, yFrac, sy, sx] of [
        [1, 0.35, -0.22, 1.85, 0.80],
        [2, 2.45, 0.08, 1.55, 0.75],
        [3, 4.50, -0.05, 1.70, 0.85],
        [4, 1.45, 0.28, 1.30, 0.70]
    ]) {
        const vMesh = makeMesh(`core_crystal_vein_${vi}`, veinGeo, matGlow, false);
        vMesh.position.set(Math.cos(ang) * L.rCore * 0.82, yFrac * coreH, Math.sin(ang) * L.rCore * 0.82);
        vMesh.rotation.set(0.35 * vi, ang, 0.25);
        vMesh.scale.set(sx, sy, sx);
        corePivot.add(vMesh);
    }
    veinGeo.dispose();

    // Glowing thermal seam rings between strata
    const seamGeo = makeLatheProfile([
        [L.rCore * 0.86, -0.005 * S], [L.rCore * 1.03, 0], [L.rCore * 0.86, 0.005 * S]
    ], 14);
    const seam1 = makeMesh('core_stratum_seam_1', seamGeo, matGlow, false);
    seam1.position.y = yMantleBot;
    corePivot.add(seam1);
    const seam2 = makeMesh('core_stratum_seam_2', seamGeo, matGlow, false);
    seam2.position.y = yCrustBot;
    corePivot.add(seam2);
    seamGeo.dispose();

    // Upper pressure seal cap & brass seal collar
    const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGlass * 0.94, L.topCapBotY - 0.014 * S], [L.rGlass * 1.18, L.topCapBotY - 0.014 * S],
        [L.rGlass * 1.18, L.topCapBotY + 0.010 * S], [L.rGlass * 0.94, L.topCapBotY + 0.012 * S]
    ], 18));
    animGroup.add(makeMesh('tube_top_collar', topCollarGeo, matBrass));
    topCollarGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topCapBotY + 0.004 * S], [L.rGlass * 1.14, L.topCapBotY + 0.004 * S],
        [L.rTopCap, L.topCapBotY + 0.022 * S], [L.rTopCap, L.topCapTopY - 0.020 * S],
        [L.rTopCap * 0.78, L.topCapTopY], [0, L.topCapTopY]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('tube_top_cap', topCapGeo, matHull)));
    topCapGeo.dispose();

    // Top circular pressure gauge bezel + circular dial decal
    const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topCapTopY - 0.004 * S], [L.rGauge * 1.16, L.topCapTopY - 0.004 * S],
        [L.rGauge * 1.16, L.topCapTopY + 0.016 * S], [L.rGauge * 0.98, L.topCapTopY + 0.018 * S],
        [0, L.topCapTopY + 0.014 * S]
    ], 16));
    const gaugeBezel = makeMesh('tube_gauge_bezel', gaugeBezelGeo, matBrass);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const gaugeCapGeo = makeLatheProfile([
        [0, L.topCapTopY + 0.006 * S], [L.rGauge * 0.98, L.topCapTopY + 0.006 * S],
        [L.rGauge * 0.98, L.topCapTopY + 0.016 * S], [0, L.topCapTopY + 0.016 * S]
    ], 16);
    const gaugeCap = makeMesh('tube_gauge_cap', gaugeCapGeo, matRubber);
    animGroup.add(gaugeCap);
    gaugeCapGeo.dispose();

    mountSurfaceDecal('tube_gauge_dial_decal', gaugeCap, decalGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    // Arched carry bail handle & dual side lugs on top cap
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.3));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const lug = makeMesh(`tube_bail_lug_${side}`, lugGeo, matMetal);
        lug.position.set(sgn * L.rTopCap * 0.72, L.topCapTopY + 0.004 * S, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const bailPts = [
        [-L.rTopCap * 0.72, L.topCapTopY + 0.010 * S, 0],
        [-L.rTopCap * 0.76, L.topCapTopY + 0.044 * S, 0],
        [-L.rTopCap * 0.36, L.topCapTopY + 0.062 * S, 0],
        [0, L.topCapTopY + 0.066 * S, 0],
        [L.rTopCap * 0.36, L.topCapTopY + 0.062 * S, 0],
        [L.rTopCap * 0.76, L.topCapTopY + 0.044 * S, 0],
        [L.rTopCap * 0.72, L.topCapTopY + 0.010 * S, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, 16, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('tube_carry_bail', bailGeo, matMetal)));
    bailGeo.dispose();

    const gripGeo = makeRoundedBox(0.056 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.4);
    const gripMesh = makeMesh('tube_bail_grip', gripGeo, matRubber);
    gripMesh.position.set(0, L.topCapTopY + 0.066 * S, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    // Front (+Z) telemetry pod with recessed screen backing & 512px display decal
    const podW = 0.088 * S, podH = 0.054 * S, podD = 0.026 * S;
    const podY = L.baseH * 0.56;
    const podZ = L.rBase - 0.006 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRecessedPanel(podW, podH, podD, 0.009 * S, 0.008 * S, 0.003 * S, { face: '+z' }));
    const podMesh = markNamedPart(makeMesh('tube_telemetry_pod', podGeo, matRubber));
    podMesh.position.set(0, podY, podZ);
    animGroup.add(podMesh);
    podGeo.dispose();

    const screenW = podW - 0.020 * S, screenH = podH - 0.020 * S;
    const screenBackGeo = makeRoundedBox(screenW, screenH, 0.006 * S, 0.0015 * S, 1, 2.2);
    const screenBack = makeMesh('tube_screen_backing', screenBackGeo, matRubber);
    screenBack.position.set(0, podY, podZ + podD * 0.5 - 0.007 * S);
    animGroup.add(screenBack);
    screenBackGeo.dispose();

    mountSurfaceDecal('tube_telemetry_decal', screenBack, decalScreen, [screenW * 0.94, screenH * 0.94], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    // Twin status indicator LEDs on top cap front bezel
    const ledGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const [li, lx] of [[1, -0.018 * S], [2, 0.018 * S]]) {
        const led = makeMesh(`tube_status_led_${li}`, ledGeo, matGlow, false);
        led.position.set(lx, L.topCapBotY + L.topCapH * 0.52, L.rTopCap - 0.002 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // Optional armored roll-cage ribs & chamfered hex shock bumpers (structure knob)
    if (hasRollCage) {
        const hexPts = makeHexPts(L.rHexBumper);
        const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.026 * S, 0.005 * S, {
            axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2
        }));
        const botBumper = markNamedPart(makeMesh('tube_hex_bumper_bot', bumperGeo, matRubber));
        botBumper.position.y = L.baseH * 0.44;
        animGroup.add(botBumper);

        const topBumper = markNamedPart(makeMesh('tube_hex_bumper_top', bumperGeo, matRubber));
        topBumper.position.y = L.topCapBotY + L.topCapH * 0.48;
        animGroup.add(topBumper);
        bumperGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.3));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const rRib = L.rCageOrbit;
            const ribPts = [
                [c * (rRib - 0.008 * S), L.baseH * 0.48, s * (rRib - 0.008 * S)],
                [c * rRib, L.baseH + 0.022 * S, s * rRib],
                [c * rRib, L.topCapBotY - 0.022 * S, s * rRib],
                [c * (rRib - 0.008 * S), L.topCapBotY + L.topCapH * 0.48, s * (rRib - 0.008 * S)]
            ];
            const ribGeo = makeTaperedTube(ribPts, 0.0085 * S, 12, 8, { profile: 'strap', aspect: 1.25 });
            animGroup.add(markNamedPart(makeMesh(`tube_cage_rib_${i + 1}`, ribGeo, matMetal)));
            ribGeo.dispose();

            const cBot = makeMesh(`tube_cage_clamp_bot_${i + 1}`, clampGeo, matBrass);
            cBot.position.set(c * (rRib - 0.004 * S), L.baseH + 0.006 * S, s * (rRib - 0.004 * S));
            cBot.rotation.y = -ang;
            animGroup.add(cBot);

            const cTop = makeMesh(`tube_cage_clamp_top_${i + 1}`, clampGeo, matBrass);
            cTop.position.set(c * (rRib - 0.004 * S), L.topCapBotY - 0.006 * S, s * (rRib - 0.004 * S));
            cTop.rotation.y = -ang;
            animGroup.add(cTop);
        }
        clampGeo.dispose();
    }

    // Optional rear (-Z) cryo-stabilizer backpack module & pressure conduit (structure knob + back_34 polish)
    if (hasCryoModule) {
        const packW = 0.068 * S, packH = 0.145 * S, packD = 0.036 * S;
        const packY = L.coreCenterY;
        const packZ = -(L.rGlass + 0.034 * S);
        const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.009 * S, 2, 2.4));
        const packMesh = markNamedPart(makeMesh('tube_rear_cryopack', packGeo, matHull));
        packMesh.position.set(0, packY, packZ);
        animGroup.add(packMesh);
        packGeo.dispose();

        // Twin vertical heat-sink ribs on rear of cryo-pack
        const finGeo = makeRoundedBox(0.010 * S, packH * 0.72, 0.014 * S, 0.003 * S, 1, 2.2);
        for (const [fi, fx] of [[1, -0.018 * S], [2, 0], [3, 0.018 * S]]) {
            const fin = makeMesh(`tube_cryo_fin_${fi}`, finGeo, matMetal);
            fin.position.set(fx, packY, packZ - packD * 0.48);
            animGroup.add(fin);
        }
        finGeo.dispose();

        // Twin curved cryo-coolant hoses linking backpack to top & bottom manifolds
        for (const [hi, yStart, yEnd] of [
            [1, packY + packH * 0.36, L.topCapBotY + L.topCapH * 0.40],
            [2, packY - packH * 0.36, L.baseH * 0.56]
        ]) {
            const hosePts = [
                [0, yStart, packZ + 0.004 * S],
                [0, (yStart + yEnd) * 0.5, packZ + 0.012 * S],
                [0, yEnd, -(L.rBase - 0.012 * S)]
            ];
            const hoseGeo = makeTaperedTube(hosePts, 0.008 * S, 10, 8, { profile: 'round' });
            animGroup.add(makeMesh(`tube_cryo_hose_${hi}`, hoseGeo, matBrass));
            hoseGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sample_tube_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}