// Asset: sewer_pressure_pipe | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'sewer_pressure_pipe',
    name: 'Sewer Pressure Pipe',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'pressure_valve'],
    sceneTags: ['sewer', 'pipe', 'pressure', 'valve', 'industrial', 'factory', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cast_iron_sewer', options: ['cast_iron_sewer', 'hazard_yellow', 'patina_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flangeBolts: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        hasBypassManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cast Iron Mainline', values: { colorway: 'cast_iron_sewer', accentColor: '', flangeBolts: 8, hasValveWheel: true, hasBypassManifold: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Straight Spool', values: { colorway: 'cast_iron_sewer', accentColor: '', flangeBolts: 6, hasValveWheel: false, hasBypassManifold: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Manifold', values: { colorway: 'hazard_yellow', accentColor: '', flangeBolts: 12, hasValveWheel: true, hasBypassManifold: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Toxic Surge', values: { colorway: 'cast_iron_sewer', accentColor: '#39FF14', flangeBolts: 8, hasValveWheel: true, hasBypassManifold: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Patina Copper Valve', values: { colorway: 'patina_copper', accentColor: '#00E5FF', flangeBolts: 10, hasValveWheel: true, hasBypassManifold: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sewer_sludge_pump', 'industrial_steam_boiler', 'factory_pressure_tank', 'drainage_sluice_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cast_iron_sewer', 'hazard_yellow', 'patina_copper'], 'cast_iron_sewer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flangeBolts = clampInt(options.flangeBolts, 6, 12, 8);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const hasBypassManifold = options.hasBypassManifold !== undefined ? Boolean(options.hasBypassManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, flangeBolts, hasValveWheel, hasBypassManifold, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cast_iron_sewer: { body: '#45525C', flange: '#2E343D', brass: '#D4A24C', wheel: '#C93B4B', pier: '#6B727A', glow: '#3FB950' },
        hazard_yellow: { body: '#D99B26', flange: '#343A42', brass: '#B8C4D0', wheel: '#C93B4B', pier: '#5B626B', glow: '#FF9E2C' },
        patina_copper: { body: '#4F7A70', flange: '#3D352E', brass: '#DDA853', wheel: '#D4623B', pier: '#696660', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cast_iron_sewer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        halfLen: 0.78 * S,
        pipeY: 0.44 * S,
        rPipe: 0.19 * S,
        rBore: 0.135 * S,
        rFlange: 0.275 * S,
        flangeThick: 0.052 * S,
        pierX: 0.44 * S,
        pierW: 0.16 * S,
        pierHalfD: 0.26 * S,
        chamberW: 0.42 * S,
        chamberH: 0.48 * S,
        chamberD: 0.46 * S,
        bonnetTopY: 0.82 * S,
        wheelY: 0.98 * S,
        rWheel: 0.22 * S,
        rGauge: 0.095 * S,
        flangeBolts,
        hasValveWheel,
        hasBypassManifold
    });

    const matBody = makeMat('mat_pipe_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFlange = makeMat('mat_pipe_flange', 'secondary_trim', {
        color: pal.flange, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_pipe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWheel = makeMat('mat_valve_wheel', 'metal_hardware', {
        color: pal.wheel, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.80,
        aoAxis: 'radial_y'
    });
    const matPier = makeMat('mat_concrete_pier', 'stone_mineral', {
        color: pal.pier, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_rubber_gasket', 'secondary_trim', {
        color: '#23272E', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sight_glass', 'glass_clear', {
        color: '#A8E6F0', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_pressure_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_sewer_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#23272E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.fillRect(8, 8, w - 16, 26);
        ctx2d.fillRect(8, h - 34, w - 16, 26);
        ctx2d.fillStyle = '#23272E';
        for (let i = -2; i < 12; i++) {
            const x0 = i * 28;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, 8); ctx2d.lineTo(x0 + 14, 8);
            ctx2d.lineTo(x0 + 2, 34); ctx2d.lineTo(x0 - 12, 34);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x0, h - 34); ctx2d.lineTo(x0 + 14, h - 34);
            ctx2d.lineTo(x0 + 2, h - 8); ctx2d.lineTo(x0 - 12, h - 8);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRESSURE 140 PSI', w * 0.5, h * 0.44, w - 36);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('SEWER MAIN // SEC-04', w * 0.5, h * 0.68, w - 36);
    }, { width: 320, height: 160, roughness: 0.55, metalness: 0.12 });

    const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.45;
        ctx2d.fillStyle = '#F4EFE0';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#252A32';
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D93838';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.20); ctx2d.stroke();
        ctx2d.strokeStyle = '#252A32';
        ctx2d.lineWidth = 5;
        for (let t = 0; t <= 8; t++) {
            const ang = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * rad * 0.64, cy + Math.sin(ang) * rad * 0.64);
            ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.84, cy + Math.sin(ang) * rad * 0.84);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#252A32';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAR', cx, cy + rad * 0.42, rad * 0.9);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 10, cy + 12);
        ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.36);
        ctx2d.stroke();
        ctx2d.fillStyle = '#252A32';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cast_iron_sewer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipe_body) matByName.mat_pipe_body.color.set(p.body);
        if (matByName.mat_pipe_flange) matByName.mat_pipe_flange.color.set(p.flange);
        if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
        if (matByName.mat_valve_wheel) matByName.mat_valve_wheel.color.set(p.wheel);
        if (matByName.mat_concrete_pier) matByName.mat_concrete_pier.color.set(p.pier);
        if (matByName.mat_pressure_glow) {
            matByName.mat_pressure_glow.color.set(g);
            setDayEmissive(matByName.mat_pressure_glow, g, 0.35);
            setNightEmissive(matByName.mat_pressure_glow, g, 1.60);
        }
        if (matByName.mat_pressure_gauge_dial) {
            setDayEmissive(matByName.mat_pressure_gauge_dial, '#FFF6E5', 0.08);
            setNightEmissive(matByName.mat_pressure_gauge_dial, g, 0.95);
        }
    });

    // ---- Primary: Main Horizontal Flanged Pressure Pipe Barrel (Watertight Recessed Bore) ----
    const hl = L.halfLen;
    const ft = L.flangeThick;
    const rp = L.rPipe;
    const rb = L.rBore;
    const rf = L.rFlange;
    const pipeProfile = [
        [0, -hl + 0.07 * S],
        [rb, -hl + 0.07 * S],
        [rb, -hl],
        [rf, -hl],
        [rf, -hl + ft],
        [rp + 0.024 * S, -hl + ft + 0.015 * S],
        [rp, -hl + ft + 0.055 * S],
        [rp, -0.32 * S],
        [rp + 0.018 * S, -0.30 * S],
        [rp + 0.018 * S, -0.25 * S],
        [rp, -0.23 * S],
        [rp, 0.23 * S],
        [rp + 0.018 * S, 0.25 * S],
        [rp + 0.018 * S, 0.30 * S],
        [rp, 0.32 * S],
        [rp, hl - ft - 0.055 * S],
        [rp + 0.024 * S, hl - ft - 0.015 * S],
        [rf, hl - ft],
        [rf, hl],
        [rb, hl],
        [rb, hl - 0.07 * S],
        [0, hl - 0.07 * S]
    ];
    const barrelGeo = makeLatheProfile(pipeProfile, 22, null, 38);
    const pipeBarrel = markNamedPart(makeMesh('pipe_main_barrel', barrelGeo, matBody));
    pipeBarrel.rotation.z = -Math.PI * 0.5;
    pipeBarrel.position.set(0, L.pipeY, 0);
    animGroup.add(pipeBarrel);
    barrelGeo.dispose();

    // ---- End Flanges: Rubber Gaskets + Parametric Radial Brass Bolts ----
    const gasketGeo = makeLatheProfile([
        [rb + 0.01 * S, -0.009 * S], [rf - 0.008 * S, -0.009 * S],
        [rf - 0.008 * S, 0.009 * S], [rb + 0.01 * S, 0.009 * S],
        [rb + 0.01 * S, -0.009 * S]
    ], 20);
    const flangeBoltGeo = makeLatheProfile([
        [0, -0.044 * S], [0.016 * S, -0.044 * S], [0.016 * S, 0.044 * S], [0, 0.044 * S]
    ], 6);
    const rBoltRing = (rp + rf) * 0.5 + 0.008 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const gasket = makeMesh(`pipe_flange_gasket_${tag}`, gasketGeo, matRubber);
        gasket.rotation.z = -Math.PI * 0.5;
        gasket.position.set(sgn * (hl - ft - 0.004 * S), L.pipeY, 0);
        animGroup.add(gasket);

        const collarRing = makeMesh(`pipe_flange_collar_${tag}`, makeLatheProfile([
            [rp + 0.012 * S, -0.014 * S], [rf + 0.006 * S, -0.014 * S],
            [rf + 0.006 * S, 0.014 * S], [rp + 0.012 * S, 0.014 * S],
            [rp + 0.012 * S, -0.014 * S]
        ], 20), matFlange);
        collarRing.rotation.z = -Math.PI * 0.5;
        collarRing.position.set(sgn * (hl - ft * 0.5), L.pipeY, 0);
        animGroup.add(collarRing);

        for (let i = 0; i < L.flangeBolts; i++) {
            const ang = (i / L.flangeBolts) * Math.PI * 2 + Math.PI / L.flangeBolts;
            const bolt = makeMesh(`pipe_flange_bolt_${tag}_${i + 1}`, flangeBoltGeo, matBrass);
            bolt.rotation.z = -Math.PI * 0.5;
            bolt.position.set(
                sgn * (hl - ft * 0.5),
                L.pipeY + Math.sin(ang) * rBoltRing,
                Math.cos(ang) * rBoltRing
            );
            animGroup.add(bolt);
        }
    }
    gasketGeo.dispose();
    flangeBoltGeo.dispose();

    // ---- Concrete Saddle Piers, Vibration Pads, Anchor Bolts & U-Bolt Straps ----
    const pierPts = [[-L.pierHalfD, 0], [L.pierHalfD, 0], [L.pierHalfD * 0.86, L.pipeY - 0.06 * S]];
    for (let s = 0; s <= 8; s++) {
        const t = s / 8;
        const ang = -Math.PI * 0.14 - t * Math.PI * 0.72;
        pierPts.push([Math.cos(ang) * (rp + 0.016 * S), L.pipeY + Math.sin(ang) * (rp + 0.016 * S)]);
    }
    pierPts.push([-L.pierHalfD * 0.86, L.pipeY - 0.06 * S]);
    const pierGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pierPts, L.pierW, 0.014 * S, { axis: 'x', bevelSegments: 2 }));

    const padPts = [];
    for (let s = 0; s <= 8; s++) {
        const ang = -Math.PI * 0.12 - (s / 8) * Math.PI * 0.76;
        padPts.push([0, L.pipeY + Math.sin(ang) * (rp + 0.006 * S), Math.cos(ang) * (rp + 0.006 * S)]);
    }
    const padGeo = makeTaperedTube(padPts, 0.022 * S, 12, 8, { profile: 'strap', aspect: 0.45, widthHint: [1, 0, 0] });

    const strapPts = [];
    for (let s = 0; s <= 10; s++) {
        const ang = -Math.PI * 0.08 + (s / 10) * Math.PI * 1.16;
        strapPts.push([0, L.pipeY + Math.sin(ang) * (rp + 0.012 * S), Math.cos(ang) * (rp + 0.012 * S)]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 14, 8, { profile: 'strap', aspect: 0.5, widthHint: [1, 0, 0] });

    const basePlinthGeo = makeRoundedBox(L.pierW + 0.08 * S, 0.055 * S, L.pierHalfD * 2 + 0.08 * S, 0.014 * S, 2, 2.5);
    const anchorBoltGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const px = sgn * L.pierX;
        const pier = markNamedPart(makeMesh(`pipe_concrete_pier_${tag}`, pierGeo, matPier));
        pier.position.set(px, 0, 0);
        animGroup.add(pier);

        const plinth = makeMesh(`pipe_pier_plinth_${tag}`, basePlinthGeo, matFlange);
        plinth.position.set(px, 0.0275 * S, 0);
        animGroup.add(plinth);

        const pad = makeMesh(`pipe_saddle_pad_${tag}`, padGeo, matRubber);
        pad.position.set(px, 0, 0);
        animGroup.add(pad);

        const strap = markNamedPart(makeMesh(`pipe_ubolt_strap_${tag}`, strapGeo, matFlange));
        strap.position.set(px, 0, 0);
        animGroup.add(strap);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const aBolt = makeMesh(`pipe_pier_bolt_${tag}_${sx > 0 ? 'o' : 'i'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
                aBolt.position.set(px + sx * (L.pierW * 0.52), 0.062 * S, sz * (L.pierHalfD * 0.88));
                animGroup.add(aBolt);
            }
        }
    }
    pierGeo.dispose();
    padGeo.dispose();
    strapGeo.dispose();
    basePlinthGeo.dispose();
    anchorBoltGeo.dispose();

    // ---- Secondary: Central Gate Valve Chamber, Bonnet & Sight Glass ----
    const chamberGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW, L.chamberH, L.chamberD, 0.045 * S, 2, 2.45));
    const chamber = markNamedPart(makeMesh('pipe_valve_chamber', chamberGeo, matFlange));
    chamber.position.set(0, L.pipeY + 0.04 * S, 0);
    animGroup.add(chamber);
    chamberGeo.dispose();

    const sightBayGeo = makeRecessedPanel(0.24 * S, 0.22 * S, 0.055 * S, 0.028 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' });
    const sightBay = markNamedPart(makeMesh('pipe_sight_bay', sightBayGeo, matBody));
    sightBay.position.set(0, L.pipeY + 0.09 * S, L.chamberD * 0.5 + 0.016 * S);
    animGroup.add(sightBay);
    sightBayGeo.dispose();

    const fluidCoreGeo = makeLatheProfile([
        [0, -0.072 * S], [0.042 * S, -0.072 * S], [0.048 * S, 0], [0.042 * S, 0.072 * S], [0, 0.072 * S]
    ], 14);
    const fluidCore = markNamedPart(makeMesh('pipe_pressure_core', fluidCoreGeo, matGlow, false));
    fluidCore.position.set(0, L.pipeY + 0.09 * S, L.chamberD * 0.5 + 0.018 * S);
    animGroup.add(fluidCore);
    fluidCoreGeo.dispose();

    const glassPaneGeo = makeRoundedBox(0.18 * S, 0.16 * S, 0.012 * S, 0.004 * S, 1, 2.5);
    const glassPane = makeMesh('pipe_sight_glass', glassPaneGeo, matGlass, false);
    glassPane.position.set(0, L.pipeY + 0.09 * S, L.chamberD * 0.5 + 0.036 * S);
    animGroup.add(glassPane);
    glassPaneGeo.dispose();

    for (const sx of [-0.048 * S, 0.048 * S]) {
        makeStrutBetween(`pipe_sight_guard_${sx > 0 ? 'r' : 'l'}`,
            [sx, L.pipeY + 0.005 * S, L.chamberD * 0.5 + 0.044 * S],
            [sx, L.pipeY + 0.175 * S, L.chamberD * 0.5 + 0.044 * S],
            0.008 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
    }

    mountSurfaceDecal('pipe_hazard_plaque', chamber, matStencil, [0.28 * S, 0.13 * S], {
        face: '+z', offsetUV: [0, -0.145 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Inspection Hatch (Back-3/4 Polish)
    const rearHatchGeo = makeRoundedBox(0.24 * S, 0.26 * S, 0.036 * S, 0.012 * S, 2, 2.5);
    const rearHatch = markNamedPart(makeMesh('pipe_rear_hatch', rearHatchGeo, matBody));
    rearHatch.position.set(0, L.pipeY + 0.04 * S, -L.chamberD * 0.5 - 0.012 * S);
    animGroup.add(rearHatch);
    rearHatchGeo.dispose();

    const smallBoltGeo = makeLatheProfile([[0, -0.016 * S], [0.014 * S, -0.016 * S], [0.014 * S, 0.016 * S], [0, 0.016 * S]], 6);
    for (const sx of [-0.085 * S, 0.085 * S]) {
        for (const sy of [-0.095 * S, 0.095 * S]) {
            const hb = makeMesh(`pipe_hatch_bolt_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, smallBoltGeo, matBrass);
            hb.rotation.x = Math.PI * 0.5;
            hb.position.set(sx, L.pipeY + 0.04 * S + sy, -L.chamberD * 0.5 - 0.028 * S);
            animGroup.add(hb);
        }
    }

    // Top Bonnet Neck + Bonnet Studs
    const bonnetGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.042 * S], [0.115 * S, 0.055 * S],
        [0.105 * S, 0.13 * S], [0.125 * S, 0.14 * S], [0.125 * S, 0.165 * S], [0, 0.165 * S]
    ], 16);
    const bonnet = markNamedPart(makeMesh('pipe_valve_bonnet', bonnetGeo, matBody));
    bonnet.position.set(0, L.pipeY + L.chamberH * 0.5 + 0.015 * S, 0);
    animGroup.add(bonnet);
    bonnetGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const bStud = makeMesh(`pipe_bonnet_stud_${i + 1}`, smallBoltGeo, matBrass);
        bStud.position.set(Math.cos(ang) * 0.132 * S, L.pipeY + L.chamberH * 0.5 + 0.062 * S, Math.sin(ang) * 0.132 * S);
        animGroup.add(bStud);
    }
    smallBoltGeo.dispose();

    // ---- Rotary Mechanism (`rotor_pivot`): Full Valve Handwheel or Compact Flow Spinner ----
    if (L.hasValveWheel) {
        const stemGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.16 * S], [0.024 * S, 0.18 * S], [0, 0.18 * S]
        ], 12);
        const stem = makeMesh('pipe_valve_stem', stemGeo, matBrass);
        stem.position.set(0, L.bonnetTopY - 0.01 * S, 0);
        animGroup.add(stem);
        stemGeo.dispose();

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelY, 0], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.026 * S, 10, 22);
        rimGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(markNamedPart(makeMesh('pipe_valve_wheel_rim', rimGeo, matWheel)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.024 * S, 0.028 * S, 0.007 * S, 1, 2.5);
        const sp1 = makeMesh('pipe_valve_spoke_1', spokeGeo, matWheel);
        const sp2 = makeMesh('pipe_valve_spoke_2', spokeGeo, matWheel);
        sp2.rotation.y = Math.PI * 0.5;
        rotorPivot.add(sp1, sp2);
        spokeGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -0.028 * S], [0.056 * S, -0.028 * S], [0.052 * S, 0.036 * S], [0.028 * S, 0.052 * S], [0, 0.052 * S]
        ], 12);
        rotorPivot.add(makeMesh('pipe_valve_hub_cap', hubGeo, matBrass));
        hubGeo.dispose();
    } else {
        const capGeo = makeLatheProfile([
            [0, 0], [0.115 * S, 0], [0.115 * S, 0.036 * S], [0.075 * S, 0.058 * S], [0, 0.058 * S]
        ], 14);
        const cap = makeMesh('pipe_blind_bonnet_cap', capGeo, matFlange);
        cap.position.set(0, L.bonnetTopY - 0.01 * S, 0);
        animGroup.add(cap);
        capGeo.dispose();

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.bonnetTopY + 0.075 * S, 0], {
            role: 'flow_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const spinHubGeo = makeLatheProfile([[0, -0.032 * S], [0.038 * S, -0.032 * S], [0.038 * S, 0.032 * S], [0, 0.032 * S]], 10);
        rotorPivot.add(makeMesh('pipe_flow_spinner_hub', spinHubGeo, matBrass));
        spinHubGeo.dispose();

        const vaneGeo = makeRoundedBox(0.16 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        const v1 = makeMesh('pipe_flow_vane_1', vaneGeo, matWheel);
        const v2 = makeMesh('pipe_flow_vane_2', vaneGeo, matWheel);
        v2.rotation.y = Math.PI * 0.5;
        rotorPivot.add(v1, v2);
        vaneGeo.dispose();
    }

    // ---- Status Beacon (Always Present on Right Chamber Shoulder for Night State) ----
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.032 * S], [0.038 * S, 0.050 * S], [0, 0.050 * S]
    ], 10);
    const beaconBase = makeMesh('pipe_beacon_base', beaconBaseGeo, matFlange);
    beaconBase.position.set(0.155 * S, L.pipeY + L.chamberH * 0.5 + 0.025 * S, 0.145 * S);
    const beaconDome = makeMesh('pipe_status_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.155 * S, L.pipeY + L.chamberH * 0.5 + 0.078 * S, 0.145 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // ---- Optional Asymmetric Bypass Manifold, Analog Pressure Gauge & Rear Relief Stack ----
    if (L.hasBypassManifold) {
        const gooseneckPts = [
            [-0.14 * S, L.pipeY + L.chamberH * 0.42, 0.12 * S],
            [-0.25 * S, L.pipeY + L.chamberH * 0.62, 0.16 * S],
            [-0.27 * S, L.pipeY + L.chamberH * 0.80, 0.18 * S]
        ];
        const riserGeo = makeTaperedTube(gooseneckPts, [0.024 * S, 0.020 * S, 0.020 * S], 12, 10);
        const gaugeRiser = markNamedPart(makeMesh('pipe_gauge_riser', riserGeo, matBrass));
        animGroup.add(gaugeRiser);
        riserGeo.dispose();

        const gaugeCaseGeo = makeLatheProfile([
            [0, -0.034 * S], [L.rGauge, -0.034 * S], [L.rGauge + 0.008 * S, 0.022 * S],
            [L.rGauge, 0.034 * S], [0, 0.034 * S]
        ], 18);
        const gaugeCase = markNamedPart(makeMesh('pipe_pressure_gauge_case', gaugeCaseGeo, matBrass));
        gaugeCase.rotation.x = Math.PI * 0.5;
        gaugeCase.position.set(-0.27 * S, L.pipeY + L.chamberH * 0.80 + L.rGauge * 0.72, 0.18 * S);
        animGroup.add(gaugeCase);
        gaugeCaseGeo.dispose();

        const dialDiam = L.rGauge * 1.78;
        mountSurfaceDecal('pipe_pressure_gauge_face', gaugeCase, matGaugeDial, [dialDiam, dialDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const bypassPts = [
            [-0.31 * S, L.pipeY, -rp * 0.75],
            [-0.31 * S, L.pipeY + 0.02 * S, -0.34 * S],
            [-0.18 * S, L.pipeY + 0.12 * S, -0.37 * S],
            [0.18 * S, L.pipeY + 0.12 * S, -0.37 * S],
            [0.31 * S, L.pipeY + 0.02 * S, -0.34 * S],
            [0.31 * S, L.pipeY, -rp * 0.75]
        ];
        const bypassGeo = makeTaperedTube(bypassPts, 0.038 * S, 18, 10);
        const bypassPipe = markNamedPart(makeMesh('pipe_rear_bypass', bypassGeo, matBrass));
        animGroup.add(bypassPipe);
        bypassGeo.dispose();

        const checkCollarGeo = makeLatheProfile([
            [0, -0.055 * S], [0.062 * S, -0.055 * S], [0.068 * S, 0], [0.062 * S, 0.055 * S], [0, 0.055 * S]
        ], 12);
        const checkCollar = makeMesh('pipe_bypass_check_valve', checkCollarGeo, matFlange);
        checkCollar.rotation.z = -Math.PI * 0.5;
        checkCollar.position.set(0, L.pipeY + 0.12 * S, -0.37 * S);
        animGroup.add(checkCollar);
        checkCollarGeo.dispose();

        const reliefStackGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.044 * S, 0.18 * S], [0.064 * S, 0.21 * S],
            [0.064 * S, 0.25 * S], [0.048 * S, 0.265 * S], [0, 0.265 * S]
        ], 12);
        const reliefStack = markNamedPart(makeMesh('pipe_relief_vent_stack', reliefStackGeo, matFlange));
        reliefStack.position.set(0.26 * S, L.pipeY + 0.10 * S, -0.34 * S);
        animGroup.add(reliefStack);
        reliefStackGeo.dispose();
    }

    // ---- Hardware Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.halfLen, L.pipeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', animGroup, [L.halfLen, L.pipeY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider([pipeBarrel, chamber], { name: 'col_pipe_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_pipe_overall', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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