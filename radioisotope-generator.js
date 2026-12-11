// Asset: radioisotope_generator | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Radioisotope Thermoelectric Generator (RTG)

export const meta = {
    id: 'radioisotope_generator',
    name: 'Radioisotope Thermoelectric Generator',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'power_generator'],
    sceneTags: ['rtg', 'radioisotope', 'generator', 'reactor', 'space', 'machinery', 'sci-fi', 'power'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mars_ceramic', options: ['mars_ceramic', 'orbital_titanium', 'hazard_reactor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasCoolantManifold: { type: 'boolean', group: 'structure', default: true },
        hasGuardCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mars Colony RTG',
            values: { colorway: 'mars_ceramic', accentColor: '', finCount: 8, hasCoolantManifold: true, hasGuardCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 6-Fin Core',
            values: { colorway: 'orbital_titanium', accentColor: '', finCount: 6, hasCoolantManifold: false, hasGuardCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Fin Reactor',
            values: { colorway: 'hazard_reactor', accentColor: '', finCount: 12, hasCoolantManifold: true, hasGuardCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Isotope',
            values: { colorway: 'mars_ceramic', accentColor: '#00E5FF', finCount: 10, hasCoolantManifold: true, hasGuardCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Orbital Caged Unit',
            values: { colorway: 'orbital_titanium', accentColor: '#FF9E2C', finCount: 8, hasCoolantManifold: false, hasGuardCage: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['lunar_solar_array', 'orbital_comms_dish', 'cryo_coolant_manifold', 'deep_space_battery_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mars_ceramic', 'orbital_titanium', 'hazard_reactor'], 'mars_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 6, 12, 8);
    const hasCoolantManifold = options.hasCoolantManifold !== undefined ? Boolean(options.hasCoolantManifold) : true;
    const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasCoolantManifold, hasGuardCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mars_ceramic: { primary: '#E8E4DC', frame: '#3A414A', fin: '#646E7A', brass: '#D4A24C', base: '#252932', glow: '#FF9E2C' },
        orbital_titanium: { primary: '#B8C4D0', frame: '#2E3540', fin: '#4E5866', brass: '#C8A862', base: '#1E222A', glow: '#00E5FF' },
        hazard_reactor: { primary: '#D99B26', frame: '#323842', fin: '#525A66', brass: '#B8C4D0', base: '#20242C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.mars_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        footH: 0.07 * S,
        plinthW: 1.24 * S,
        plinthH: 0.14 * S,
        plinthD: 1.12 * S,
        pedW: 0.86 * S,
        pedH: 0.44 * S,
        pedD: 0.78 * S,
        pedBotY: 0.19 * S,
        pedTopY: 0.63 * S,
        rCore: 0.25 * S,
        coreH: 0.82 * S,
        coreBotY: 0.60 * S,
        coreTopY: 1.42 * S,
        finSpan: 0.21 * S,
        finThick: 0.026 * S,
        shroudBotY: 1.39 * S,
        shroudH: 0.17 * S,
        rShroud: 0.28 * S,
        rRotor: 0.21 * S,
        portY: 0.41 * S,
        rFlange: 0.125 * S,
        rDial: 0.088 * S,
        rTank: 0.125 * S,
        rValve: 0.115 * S,
        cageHalfX: 0.56 * S,
        cageHalfZ: 0.50 * S,
        cageTopY: 1.50 * S,
        finCount,
        hasCoolantManifold,
        hasGuardCage
    });

    const matBase = makeMat('mat_rtg_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matPrimary = makeMat('mat_rtg_ceramic', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.26, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rtg_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matFin = makeMat('mat_rtg_fin', 'metal_hardware', {
        color: pal.fin, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_rtg_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_rtg_rotor', 'metal_hardware', {
        color: '#C4D0DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_rtg_valve', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_rtg_glass', 'glass_clear', {
        color: '#9EDBF4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false, renderOrder: 4
    });
    const matGlow = makeMat('mat_rtg_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_rtg_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('RTG-238', 24, 54, w - 48);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CORE 742K', 24, 96, w - 48);
        ctx2d.fillText('OUT 1.4kW', 24, 130, w - 48);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let i = 0; i <= 24; i++) {
            const px = 24 + (i / 24) * (w - 48);
            const py = 192 + Math.sin(i * 0.65) * 26;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDial = makeCanvasDecal('mat_rtg_rad_dial', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#181D26';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.88, Math.PI * 0.78, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.88, Math.PI * 1.85, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.58, cy - r * 0.42); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matHazard = makeCanvasDecal('mat_rtg_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E5B22A';
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#1A1E24';
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        const cx = w * 0.5, cy = h * 0.42;
        ctx2d.fillStyle = '#1A1E24';
        for (let k = 0; k < 3; k++) {
            const a0 = -Math.PI * 0.5 + k * (Math.PI * 2 / 3) - 0.42;
            const a1 = a0 + 0.84;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.arc(cx, cy, 56, a0, a1);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E5B22A';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 20, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#1A1E24';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 12, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PU-238 HOT', cx, h - 38, w - 64);
    }, { width: 256, height: 256, roughness: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mars_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rtg_ceramic) matByName.mat_rtg_ceramic.color.set(p.primary);
        if (matByName.mat_rtg_frame) matByName.mat_rtg_frame.color.set(p.frame);
        if (matByName.mat_rtg_fin) matByName.mat_rtg_fin.color.set(p.fin);
        if (matByName.mat_rtg_brass) matByName.mat_rtg_brass.color.set(p.brass);
        if (matByName.mat_rtg_valve) matByName.mat_rtg_valve.color.set(p.brass);
        if (matByName.mat_rtg_base) matByName.mat_rtg_base.color.set(p.base);
        if (matByName.mat_rtg_core_glow) {
            matByName.mat_rtg_core_glow.color.set(g);
            setDayEmissive(matByName.mat_rtg_core_glow, g, 0.42);
            setNightEmissive(matByName.mat_rtg_core_glow, g, 1.65);
        }
    });

    const baseGroup = makeGroup('rtg_base_assembly');
    animGroup.add(baseGroup);

    const footGeo = makeRoundedBox(0.24 * S, L.footH, 0.24 * S, 0.022 * S, 2, 2.4);
    const boltGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`rtg_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBase);
            foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.38));
            baseGroup.add(foot);
            const bolt = makeMesh(`rtg_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.plinthW * 0.42), L.pedBotY + 0.016 * S, sz * (L.plinthD * 0.40));
            baseGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'rtg_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.03 * S, 2, 2.45)),
        matFrame
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5 - 0.014 * S, 0);
    baseGroup.add(plinth);

    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.042 * S, { segments: 2, smoothness: 2.4, taper: 0.92, taperAnchor: 'bottom' }));
    const pedestal = markNamedPart(makeMesh('rtg_pedestal_housing', pedGeo, matPrimary));
    pedestal.position.set(0, L.pedBotY + L.pedH * 0.5, 0);
    baseGroup.add(pedestal);
    pedGeo.dispose();

    const screenBay = markNamedPart(makeMesh(
        'rtg_telemetry_bay',
        makeRecessedPanel(0.36 * S, 0.26 * S, 0.055 * S, 0.032 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' }),
        matFrame
    ));
    screenBay.position.set(-0.14 * S, L.pedBotY + 0.24 * S, L.pedD * 0.5 - 0.005 * S);
    baseGroup.add(screenBay);
    mountSurfaceDecal('rtg_telemetry_screen', screenBay, matScreen, [0.28 * S, 0.18 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    const dialBezelGeo = makeLatheProfile([
        [0, 0], [L.rDial * 1.12, 0], [L.rDial * 1.12, 0.034 * S], [L.rDial * 0.98, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(16, 12));
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialBezel = markNamedPart(makeMesh('rtg_dial_bezel', dialBezelGeo, matBrass));
    dialBezel.position.set(0.22 * S, L.pedBotY + 0.26 * S, L.pedD * 0.5 - 0.010 * S);
    baseGroup.add(dialBezel);
    dialBezelGeo.dispose();
    mountSurfaceDecal('rtg_rad_dial', dialBezel, matDial, [L.rDial * 1.72, L.rDial * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    const switchGeo = makeRoundedBox(0.032 * S, 0.052 * S, 0.038 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 2; i++) {
        const sw = makeMesh(`rtg_breaker_switch_${i + 1}`, switchGeo, matBrass);
        sw.position.set(0.16 * S + i * 0.11 * S, L.pedBotY + 0.10 * S, L.pedD * 0.5 + 0.006 * S);
        baseGroup.add(sw);
    }
    switchGeo.dispose();

    const rearRibGeo = makeRoundedBox(0.60 * S, 0.028 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`rtg_rear_heatsink_${i + 1}`, rearRibGeo, matFrame);
        rib.position.set(0, L.pedBotY + 0.08 * S + i * 0.065 * S, -(L.pedD * 0.5 + 0.004 * S));
        baseGroup.add(rib);
    }
    rearRibGeo.dispose();
    mountSurfaceDecal('rtg_hazard_stencil', pedestal, matHazard, [0.22 * S, 0.19 * S], {
        face: '-z', offsetUV: [0, 0.10 * S], surfaceOffset: 0.005 * S, parent: baseGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange * 1.24, 0], [L.rFlange * 1.24, 0.036 * S],
        [L.rFlange * 0.92, 0.036 * S], [L.rFlange * 0.92, 0.14 * S], [L.rFlange * 1.16, 0.14 * S],
        [L.rFlange * 1.16, 0.175 * S], [0, 0.175 * S]
    ], lodSeg(16, 12));
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`rtg_power_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.pedW * 0.48), L.portY, 0);
        baseGroup.add(flange);
    }
    flangeGeo.dispose();

    const coreGroup = makeGroup('rtg_core_assembly');
    animGroup.add(coreGroup);

    const coreLatheGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.22, 0], [L.rCore * 1.22, 0.065 * S],
        [L.rCore * 1.04, 0.095 * S], [L.rCore * 1.04, 0.34 * S],
        [L.rCore * 0.88, 0.36 * S], [L.rCore * 0.88, 0.50 * S],
        [L.rCore * 1.04, 0.52 * S], [L.rCore * 1.04, L.coreH - 0.08 * S],
        [L.rCore * 1.18, L.coreH - 0.05 * S], [L.rCore * 1.18, L.coreH], [0, L.coreH]
    ], lodSeg(24, 16));
    const coreVessel = markNamedPart(makeMesh('rtg_core_vessel', coreLatheGeo, matPrimary));
    coreVessel.position.set(0, L.coreBotY, 0);
    coreGroup.add(coreVessel);
    coreLatheGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.16, 0], [L.rCore * 1.16, 0.058 * S], [L.rCore * 1.08, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(20, 14));
    for (const [idx, cy] of [L.coreBotY + 0.09 * S, L.coreBotY + 0.53 * S, L.coreTopY - 0.08 * S].entries()) {
        const collar = makeMesh(`rtg_core_collar_${idx + 1}`, collarGeo, matFrame);
        collar.position.set(0, cy, 0);
        coreGroup.add(collar);
    }
    collarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', coreGroup, [0, L.coreBotY + 0.43 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const isotopeCoreGeo = makeLatheProfile([
        [0, -0.062 * S], [L.rCore * 0.94, -0.062 * S], [L.rCore * 0.96, 0], [L.rCore * 0.94, 0.062 * S], [0, 0.062 * S]
    ], lodSeg(20, 14));
    corePivot.add(markNamedPart(makeMesh('rtg_isotope_ring', isotopeCoreGeo, matGlow, false)));
    isotopeCoreGeo.dispose();

    const sightGlassGeo = makeLatheProfile([
        [L.rCore * 1.03, -0.070 * S], [L.rCore * 1.06, -0.070 * S], [L.rCore * 1.06, 0.070 * S], [L.rCore * 1.03, 0.070 * S]
    ], lodSeg(20, 14));
    corePivot.add(makeMesh('rtg_sight_glass', sightGlassGeo, matGlass, false));
    sightGlassGeo.dispose();

    const finProfile = [
        [0, 0],
        [L.finSpan, 0.055 * S],
        [L.finSpan * 0.96, 0.56 * S],
        [L.finSpan * 0.68, 0.65 * S],
        [0, 0.65 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finProfile, L.finThick, 0.007 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0.012 * S }));
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2 + Math.PI / L.finCount;
        const fin = makeMesh(`rtg_radiator_fin_${i + 1}`, finGeo, matFin);
        fin.position.set(Math.cos(ang) * (L.rCore * 0.94), L.coreBotY + 0.11 * S, -Math.sin(ang) * (L.rCore * 0.94));
        fin.rotation.y = ang;
        coreGroup.add(fin);
    }
    finGeo.dispose();

    const shroudGeo = makeLatheProfile([
        [L.rShroud * 0.80, 0], [L.rShroud, 0], [L.rShroud * 1.04, 0.05 * S],
        [L.rShroud * 1.02, L.shroudH], [L.rShroud * 0.84, L.shroudH],
        [L.rShroud * 0.84, 0.04 * S], [L.rShroud * 0.80, 0.04 * S]
    ], lodSeg(24, 16));
    const shroud = markNamedPart(makeMesh('rtg_fan_shroud', shroudGeo, matFrame));
    shroud.position.set(0, L.shroudBotY, 0);
    coreGroup.add(shroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', coreGroup, [0, L.shroudBotY + L.shroudH * 0.52, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.042 * S], [0.068 * S, -0.042 * S], [0.072 * S, 0.025 * S], [0.046 * S, 0.048 * S], [0, 0.048 * S]
    ], lodSeg(14, 10));
    rotorPivot.add(markNamedPart(makeMesh('rtg_rotor_hub', rotorHubGeo, matRotor)));
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rRotor * 0.78, 0.014 * S, 0.068 * S, 0.005 * S, 1, 2.4);
    for (let b = 0; b < 5; b++) {
        const ang = (b / 5) * Math.PI * 2;
        const bladeHolder = makeGroup(`rtg_blade_holder_${b + 1}`);
        bladeHolder.rotation.y = ang;
        const blade = makeMesh(`rtg_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(L.rRotor * 0.54, 0, 0);
        blade.rotation.x = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    const grilleBarGeo = makeRoundedBox(L.rShroud * 1.88, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    const barA = makeMesh('rtg_shroud_bar_a', grilleBarGeo, matBrass);
    barA.position.set(0, L.shroudBotY + L.shroudH + 0.006 * S, 0);
    const barB = makeMesh('rtg_shroud_bar_b', grilleBarGeo, matBrass);
    barB.position.set(0, L.shroudBotY + L.shroudH + 0.006 * S, 0);
    barB.rotation.y = Math.PI * 0.5;
    coreGroup.add(barA, barB);
    grilleBarGeo.dispose();

    const mastBracket = makeMesh('rtg_beacon_bracket', makeRoundedBox(0.14 * S, 0.06 * S, 0.14 * S, 0.012 * S, 1, 2.4), matFrame);
    mastBracket.position.set(-L.pedW * 0.46, L.pedTopY - 0.05 * S, -L.pedD * 0.36);
    baseGroup.add(mastBracket);
    makeStrutBetween('rtg_telemetry_mast', [-L.pedW * 0.46, L.pedTopY - 0.03 * S, -L.pedD * 0.36], [-L.pedW * 0.46, L.coreTopY + 0.08 * S, -L.pedD * 0.36], [0.024 * S, 0.018 * S], matFrame, { embed: 0.02 * S, parent: baseGroup });
    const beaconDome = markNamedPart(makeMesh('rtg_status_beacon', new THREE.SphereGeometry(0.050 * S, 12, 10), matGlow, false));
    beaconDome.position.set(-L.pedW * 0.46, L.coreTopY + 0.11 * S, -L.pedD * 0.36);
    baseGroup.add(beaconDome);

    if (L.hasCoolantManifold) {
        const tankX = L.pedW * 0.54;
        const tankZ = -0.18 * S;
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.72, 0.02 * S], [L.rTank, 0.08 * S],
            [L.rTank, 0.52 * S], [L.rTank * 0.72, 0.58 * S], [0, 0.60 * S]
        ], lodSeg(16, 12));
        const tank = markNamedPart(makeMesh('rtg_coolant_tank', tankGeo, matPrimary));
        tank.position.set(tankX, L.pedBotY + 0.36 * S, tankZ);
        baseGroup.add(tank);
        tankGeo.dispose();

        const bandGeo = makeLatheProfile([[0, 0], [L.rTank * 1.08, 0], [L.rTank * 1.08, 0.036 * S], [0, 0.036 * S]], lodSeg(16, 12));
        for (const [idx, by] of [L.pedBotY + 0.50 * S, L.pedBotY + 0.74 * S].entries()) {
            const band = makeMesh(`rtg_tank_band_${idx + 1}`, bandGeo, matFrame);
            band.position.set(tankX, by, tankZ);
            baseGroup.add(band);
            makeStrutBetween(`rtg_tank_brace_${idx + 1}`, [L.rCore * 0.92, by + 0.018 * S, tankZ * 0.5], [tankX, by + 0.018 * S, tankZ], 0.020 * S, matFrame, { embed: 0.02 * S, parent: baseGroup });
        }
        bandGeo.dispose();

        const pipeUpperGeo = makeTaperedTube([
            [tankX, L.pedBotY + 0.94 * S, tankZ],
            [tankX, L.pedBotY + 1.06 * S, tankZ],
            [L.rCore * 0.85, L.pedBotY + 1.06 * S, tankZ * 0.35]
        ], 0.024 * S, 12, 8);
        baseGroup.add(makeMesh('rtg_coolant_pipe_upper', pipeUpperGeo, matBrass));
        pipeUpperGeo.dispose();

        const pipeLowerGeo = makeTaperedTube([
            [tankX, L.pedBotY + 0.38 * S, tankZ],
            [tankX, L.pedBotY + 0.24 * S, tankZ],
            [L.pedW * 0.42, L.pedBotY + 0.24 * S, tankZ]
        ], 0.024 * S, 12, 8);
        baseGroup.add(makeMesh('rtg_coolant_pipe_lower', pipeLowerGeo, matBrass));
        pipeLowerGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', baseGroup, [tankX + L.rTank + 0.045 * S, L.pedBotY + 0.66 * S, tankZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        makeStrutBetween('rtg_valve_stem', [-0.065 * S, 0, 0], [0, 0, 0], 0.018 * S, matFrame, { embed: 0.012 * S, parent: valvePivot });
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 16);
        rimGeo.rotateY(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('rtg_valve_rim', rimGeo, matValve)));
        rimGeo.dispose();
        const spokeGeo = makeRoundedBox(0.018 * S, L.rValve * 1.9, 0.020 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('rtg_valve_spoke_1', spokeGeo, matValve);
        const sp2 = makeMesh('rtg_valve_spoke_2', spokeGeo, matValve);
        sp2.rotation.x = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    if (L.hasGuardCage) {
        const cageCorners = [
            [-L.cageHalfX, -L.cageHalfZ],
            [L.cageHalfX, -L.cageHalfZ],
            [L.cageHalfX, L.cageHalfZ],
            [-L.cageHalfX, L.cageHalfZ]
        ];
        for (let i = 0; i < 4; i++) {
            const [cx, cz] = cageCorners[i];
            const [nx, nz] = cageCorners[(i + 1) % 4];
            makeStrutBetween(`rtg_cage_post_${i + 1}`, [cx, L.pedBotY - 0.02 * S, cz], [cx * 0.88, L.cageTopY, cz * 0.88], 0.026 * S, matFrame, { embed: 0.022 * S, parent: baseGroup });
            makeStrutBetween(`rtg_cage_rail_${i + 1}`, [cx * 0.88, L.cageTopY, cz * 0.88], [nx * 0.88, L.cageTopY, nz * 0.88], 0.024 * S, matBrass, { embed: 0.020 * S, parent: baseGroup });
        }
        const bailGeo = makeTaperedTube([
            [-L.cageHalfX * 0.86, L.cageTopY, 0],
            [-L.cageHalfX * 0.72, L.cageTopY + 0.14 * S, 0],
            [-L.cageHalfX * 0.56, L.cageTopY + 0.14 * S, 0],
            [-L.cageHalfX * 0.48, L.cageTopY, 0]
        ], 0.018 * S, 10, 8);
        const bailL = makeMesh('rtg_lift_bail_l', bailGeo, matBrass);
        const bailR = makeMesh('rtg_lift_bail_r', bailGeo, matBrass);
        bailR.rotation.y = Math.PI;
        baseGroup.add(bailL, bailR);
        bailGeo.dispose();
    }

    addSocket('port_a', animGroup, [-(L.pedW * 0.48 + 0.175 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pedW * 0.48 + 0.175 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.shroudBotY + L.shroudH + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });

    addAutoCollider(baseGroup, { name: 'col_rtg_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(coreGroup, { name: 'col_rtg_core', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}