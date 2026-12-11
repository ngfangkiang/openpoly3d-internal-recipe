// Asset: nuclear_rtg_generator | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Radioisotope Thermoelectric Generator with radial fins, top cooling turbine & telemetry mast

export const meta = {
    id: 'nuclear_rtg_generator',
    name: 'Nuclear RTG Generator',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'power_generator'],
    sceneTags: ['nuclear', 'rtg', 'generator', 'space', 'reactor', 'thermoelectric', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_lunar', options: ['nasa_lunar', 'mars_hazard', 'orbital_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 8, min: 4, max: 12, step: 2 },
        hasTelemetryMast: { type: 'boolean', group: 'structure', default: true },
        hasProtectiveCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lunar MMRTG Standard',
            values: { colorway: 'nasa_lunar', accentColor: '', finCount: 8, hasTelemetryMast: true, hasProtectiveCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Fin Core',
            values: { colorway: 'orbital_stealth', accentColor: '', finCount: 4, hasTelemetryMast: false, hasProtectiveCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Fin Mars Unit',
            values: { colorway: 'mars_hazard', accentColor: '', finCount: 12, hasTelemetryMast: true, hasProtectiveCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Cherenkov',
            values: { colorway: 'nasa_lunar', accentColor: '#00E5FF', finCount: 10, hasTelemetryMast: true, hasProtectiveCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Fin Telemetry Rig',
            values: { colorway: 'mars_hazard', accentColor: '#FF9E2C', finCount: 6, hasTelemetryMast: true, hasProtectiveCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['solar_array_tower', 'cryo_coolant_tank', 'lunar_rover_drone', 'orbital_comm_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_lunar', 'mars_hazard', 'orbital_stealth'], 'nasa_lunar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 4, 12, 8);
    const hasTelemetryMast = options.hasTelemetryMast !== undefined ? Boolean(options.hasTelemetryMast) : true;
    const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasTelemetryMast, hasProtectiveCage, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_lunar: { casing: '#DCE4EC', frame: '#3A414A', hardware: '#D4A24C', plinth: '#2A2F38', fin: '#4A5260', glow: '#00E5FF' },
        mars_hazard: { casing: '#D98B2B', frame: '#363C45', hardware: '#C8D2DC', plinth: '#2B2826', fin: '#454A52', glow: '#FF9E2C' },
        orbital_stealth: { casing: '#46505E', frame: '#262B33', hardware: '#9FB0C4', plinth: '#1E2229', fin: '#323944', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_lunar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        finCount,
        plinthW: 1.26 * S,
        plinthH: 0.20 * S,
        plinthD: 1.12 * S,
        pedestalH: 0.14 * S,
        coreBotY: 0.32 * S,
        coreH: 1.02 * S,
        rCore: 0.27 * S,
        finSpan: 0.22 * S,
        finH: 0.66 * S,
        finThick: 0.028 * S,
        shroudY: 1.40 * S,
        rShroud: 0.34 * S,
        rotorY: 1.41 * S,
        rRotor: 0.27 * S,
        portY: 0.56 * S,
        rFlange: 0.125 * S,
        rGauge: 0.092 * S,
        rCage: 0.53 * S,
        mastX: -0.50 * S,
        mastZ: -0.34 * S
    });

    const matPlinth = makeMat('mat_rtg_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matCasing = makeMat('mat_rtg_casing', 'primary_surface', {
        color: pal.casing, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rtg_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82
    });
    const matFin = makeMat('mat_rtg_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_rtg_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_rtg_rotor', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_rtg_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_rtg_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_lunar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rtg_plinth) matByName.mat_rtg_plinth.color.set(p.plinth);
        if (matByName.mat_rtg_casing) matByName.mat_rtg_casing.color.set(p.casing);
        if (matByName.mat_rtg_frame) matByName.mat_rtg_frame.color.set(p.frame);
        if (matByName.mat_rtg_fin) matByName.mat_rtg_fin.color.set(p.fin);
        if (matByName.mat_rtg_hardware) matByName.mat_rtg_hardware.color.set(p.hardware);
        if (matByName.mat_rtg_core_glow) {
            matByName.mat_rtg_core_glow.color.set(g);
            setDayEmissive(matByName.mat_rtg_core_glow, g, 0.35);
            setNightEmissive(matByName.mat_rtg_core_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Plinth Skid & Anchors ----
    const plinthSlab = markNamedPart(makeMesh(
        'rtg_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 2, 2.5)),
        matPlinth
    ));
    plinthSlab.position.set(0, L.plinthH * 0.5 + 0.03 * S, 0);
    animGroup.add(plinthSlab);

    const footPadGeo = makeRoundedBox(0.22 * S, 0.055 * S, 0.22 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.026 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`rtg_footpad_${tag}`, footPadGeo, matFrame);
            pad.position.set(sx * (L.plinthW * 0.43), 0.0275 * S, sz * (L.plinthD * 0.42));
            animGroup.add(pad);

            const bolt = makeMesh(`rtg_anchor_bolt_${tag}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.plinthW * 0.42), L.plinthH + 0.024 * S, sz * (L.plinthD * 0.40));
            animGroup.add(bolt);
        }
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const sideRailGeo = makeRoundedBox(0.065 * S, 0.075 * S, L.plinthD * 0.82, 0.016 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`rtg_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matFrame);
        rail.position.set(sx * (L.plinthW * 0.5 + 0.02 * S), L.plinthH * 0.55 + 0.03 * S, 0);
        animGroup.add(rail);
    }
    sideRailGeo.dispose();

    const upperDeck = makeMesh(
        'rtg_pedestal_deck',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.48 * S, 0],
            [0.48 * S, 0.05 * S],
            [0.42 * S, L.pedestalH],
            [0, L.pedestalH]
        ], lodSeg(16, 12))),
        matFrame
    );
    upperDeck.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(upperDeck);

    // ---- 2. Shielded Isotope Core Cask & Energy Core Pivot ----
    const caskGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCore * 1.18, 0],
        [L.rCore * 1.18, 0.10 * S],
        [L.rCore * 1.02, 0.14 * S],
        [L.rCore, 0.18 * S],
        [L.rCore, 0.42 * S],
        [L.rCore * 0.84, 0.44 * S],
        [L.rCore * 0.84, 0.60 * S],
        [L.rCore, 0.62 * S],
        [L.rCore, 0.88 * S],
        [L.rCore * 1.12, 0.92 * S],
        [L.rCore * 1.12, L.coreH],
        [0, L.coreH]
    ], lodSeg(20, 14)));
    const coreCask = markNamedPart(makeMesh('rtg_core_cask', caskGeo, matCasing));
    coreCask.position.set(0, L.coreBotY, 0);
    animGroup.add(coreCask);
    caskGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rCore * 1.14, 0],
        [L.rCore * 1.14, 0.055 * S],
        [L.rCore * 1.06, 0.075 * S],
        [0, 0.075 * S]
    ], lodSeg(18, 12));
    const botCollar = makeMesh('rtg_core_collar_bot', collarGeo, matFrame);
    botCollar.position.set(0, L.coreBotY + 0.10 * S, 0);
    const topCollar = makeMesh('rtg_core_collar_top', collarGeo, matFrame);
    topCollar.position.set(0, L.coreBotY + 0.86 * S, 0);
    animGroup.add(botCollar, topCollar);
    collarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreBotY + 0.52 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 0.89, 0.026 * S, 8, lodSeg(20, 14));
    coreRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('rtg_core_glow_ring', coreRingGeo, matGlow, false)));
    coreRingGeo.dispose();

    const fuelRibGeo = makeRoundedBox(0.036 * S, 0.13 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`rtg_core_fuel_rib_${k + 1}`, fuelRibGeo, matHardware);
        rib.position.set(Math.cos(ang) * L.rCore * 0.90, 0, Math.sin(ang) * L.rCore * 0.90);
        rib.rotation.y = -ang;
        corePivot.add(rib);
    }
    fuelRibGeo.dispose();

    const sightGlassGeo = new THREE.CylinderGeometry(L.rCore * 0.97, L.rCore * 0.97, 0.15 * S, lodSeg(18, 12), 1, true);
    const sightGlass = makeMesh('rtg_core_sight_glass', sightGlassGeo, matGlass, false);
    sightGlass.position.set(0, L.coreBotY + 0.52 * S, 0);
    animGroup.add(sightGlass);
    sightGlassGeo.dispose();

    // ---- 3. Radial Thermoelectric Radiator Fins ----
    const rFinIn = L.rCore - 0.025 * S;
    const rFinOutBot = L.rCore + L.finSpan;
    const rFinOutTop = L.rCore + L.finSpan * 0.86;
    const finHalfH = L.finH * 0.5;
    const finProfile = [
        [rFinIn, -finHalfH],
        [rFinOutBot, -finHalfH + 0.045 * S],
        [rFinOutTop, finHalfH - 0.065 * S],
        [rFinIn, finHalfH]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finProfile, L.finThick, 0.008 * S, { axis: 'z', bevelSegments: 2 }));
    const finY = L.coreBotY + 0.53 * S;
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2 + Math.PI / L.finCount;
        const fin = makeMesh(`rtg_radiator_fin_${i + 1}`, finGeo, matFin);
        fin.position.set(0, finY, 0);
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- 4. Top Active Cooling Shroud & Spinning Turbine (rotor_pivot) ----
    const shroudRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rShroud * 0.86, 0],
        [L.rShroud, 0],
        [L.rShroud, 0.11 * S],
        [L.rShroud * 0.94, 0.14 * S],
        [L.rShroud * 0.86, 0.14 * S],
        [L.rShroud * 0.86, 0]
    ], lodSeg(22, 16)));
    const shroudRing = markNamedPart(makeMesh('rtg_shroud_ring', shroudRingGeo, matCasing));
    shroudRing.position.set(0, L.shroudY - 0.06 * S, 0);
    animGroup.add(shroudRing);
    shroudRingGeo.dispose();

    for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pA = [Math.cos(ang) * L.rCore * 0.92, L.coreBotY + L.coreH - 0.03 * S, Math.sin(ang) * L.rCore * 0.92];
        const pB = [Math.cos(ang) * L.rShroud * 0.92, L.shroudY + 0.01 * S, Math.sin(ang) * L.rShroud * 0.92];
        makeStrutBetween(`rtg_shroud_strut_${s + 1}`, pA, pB, 0.020 * S, matFrame, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.05 * S],
        [0.095 * S, -0.05 * S],
        [0.095 * S, 0.035 * S],
        [0.058 * S, 0.085 * S],
        [0, 0.095 * S]
    ], lodSeg(14, 10));
    rotorPivot.add(markNamedPart(makeMesh('rtg_rotor_hub', rotorHubGeo, matRotor)));
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rRotor - 0.05 * S, 0.014 * S, 0.072 * S, 0.005 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`rtg_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * (L.rRotor * 0.56), 0.005 * S, Math.sin(ang) * (L.rRotor * 0.56));
        blade.rotation.set(0.32, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // ---- 5. Front Telemetry Console, Circular Gauge & Hazard Stencil (+Z) ----
    const consoleBox = markNamedPart(makeMesh(
        'rtg_front_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.34 * S, 0.16 * S, 0.032 * S, 0.025 * S, 0.012 * S, { upAxis: '+z' })),
        matCasing
    ));
    consoleBox.position.set(0, L.plinthH + 0.24 * S, 0.40 * S);
    animGroup.add(consoleBox);

    const screenBack = makeMesh('rtg_screen_back', makeRoundedBox(0.20 * S, 0.13 * S, 0.024 * S, 0.006 * S, 1, 2.5), matFrame);
    screenBack.position.set(0.095 * S, L.plinthH + 0.28 * S, 0.465 * S);
    animGroup.add(screenBack);

    const matScreenDecal = makeCanvasDecal('mat_rtg_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('MMRTG-238', 22, 48, w - 44);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('OUT: 110W', 22, 86, w - 44);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('CORE: 482K', 22, 118, w - 44);
    }, {
        width: 256, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('rtg_telemetry_screen', screenBack, matScreenDecal, [0.18 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dialPlateGeo = makeLatheProfile([[0, -0.015 * S], [L.rGauge, -0.015 * S], [L.rGauge, 0.015 * S], [0, 0.015 * S]], lodSeg(16, 12));
    dialPlateGeo.rotateX(Math.PI * 0.5);
    const dialPlate = makeMesh('rtg_gauge_dial_plate', dialPlateGeo, matFrame);
    dialPlate.position.set(-0.11 * S, L.plinthH + 0.27 * S, 0.472 * S);
    animGroup.add(dialPlate);
    dialPlateGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 1.03, 0.013 * S, 8, lodSeg(18, 12));
    const gaugeRim = makeMesh('rtg_gauge_rim', gaugeRimGeo, matHardware);
    gaugeRim.position.set(-0.11 * S, L.plinthH + 0.27 * S, 0.486 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_rtg_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181E28';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.40, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.40, Math.PI * 1.85, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.26, cy - h * 0.20); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('rtg_pressure_gauge', dialPlate, matGaugeDecal, [L.rGauge * 1.74, L.rGauge * 1.74], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const hazardPlate = makeMesh('rtg_hazard_plate', makeRoundedBox(0.36 * S, 0.11 * S, 0.028 * S, 0.006 * S, 1, 2.5), matFrame);
    hazardPlate.position.set(0, L.plinthH * 0.52 + 0.03 * S, L.plinthD * 0.5 + 0.008 * S);
    animGroup.add(hazardPlate);

    const matHazardDecal = makeCanvasDecal('mat_rtg_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E5B22C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B1E24';
        for (let x = -h; x < w + h; x += 40) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 18, 0); ctx2d.lineTo(x - 14, h); ctx2d.lineTo(x - 32, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#E5B22C';
        ctx2d.fillRect(46, 14, w - 92, h - 28);
        ctx2d.strokeStyle = '#1B1E24';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(46, 14, w - 92, h - 28);
        ctx2d.fillStyle = '#1B1E24';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('RTG RADIOISOTOPE', 62, h * 0.64, w - 124);
    }, { width: 512, height: 128, transparent: false });
    mountSurfaceDecal('rtg_hazard_stencil', hazardPlate, matHazardDecal, [0.33 * S, 0.092 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 6. Side Umbilical Pipe Flanges (-X / +X) ----
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange, 0],
        [L.rFlange, 0.038 * S],
        [L.rFlange * 0.76, 0.038 * S],
        [L.rFlange * 0.76, 0.16 * S],
        [L.rFlange * 0.92, 0.16 * S],
        [L.rFlange * 0.92, 0.20 * S],
        [0, 0.20 * S]
    ], lodSeg(14, 10));
    const portCollarGeo = makeRoundedBox(0.11 * S, 0.22 * S, 0.22 * S, 0.022 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const collar = makeMesh(`rtg_port_mount_${tag}`, portCollarGeo, matFrame);
        collar.position.set(sx * (L.rCore + 0.03 * S), L.portY, 0);
        animGroup.add(collar);

        const flange = makeMesh(`rtg_pipe_flange_${tag}`, flangeGeo, matHardware);
        flange.rotation.z = -sx * Math.PI * 0.5;
        flange.position.set(sx * (L.rCore + 0.05 * S), L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();
    portCollarGeo.dispose();

    // ---- 7. Rear Thermal Manifold & Braided Coolant Hoses (-Z for back_34 polish) ----
    const rearManifold = markNamedPart(makeMesh(
        'rtg_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, 0.20 * S, 0.032 * S, 2, 2.5)),
        matFrame
    ));
    rearManifold.position.set(0, L.plinthH + 0.22 * S, -0.36 * S);
    animGroup.add(rearManifold);

    const ventCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.045 * S], [0.048 * S, 0.07 * S], [0, 0.07 * S]], 10);
    ventCapGeo.rotateX(-Math.PI * 0.5);
    const rearVent = makeMesh('rtg_rear_vent_cap', ventCapGeo, matHardware);
    rearVent.position.set(0, L.plinthH + 0.24 * S, -0.45 * S);
    animGroup.add(rearVent);
    ventCapGeo.dispose();

    for (const sx of [-1, 1]) {
        const hosePts = [
            [sx * 0.14 * S, L.plinthH + 0.34 * S, -0.35 * S],
            [sx * 0.19 * S, L.plinthH + 0.56 * S, -0.42 * S],
            [sx * 0.16 * S, L.plinthH + 0.86 * S, -0.34 * S],
            [sx * 0.12 * S, L.coreBotY + 0.88 * S, -L.rCore * 0.86]
        ];
        const hoseGeo = makeTaperedTube(hosePts, 0.022 * S, 12, 8);
        animGroup.add(makeMesh(`rtg_rear_hose_${sx > 0 ? 'l' : 'r'}`, hoseGeo, matFrame));
        hoseGeo.dispose();
    }

    // ---- 8. Structure Knob A: Protective Tubular Roll-Cage ----
    if (hasProtectiveCage) {
        const cageTopY = L.coreBotY + 0.92 * S;
        const cageBotY = L.plinthH + 0.02 * S;
        for (let c = 0; c < 4; c++) {
            const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
            const pBot = [Math.cos(ang) * (L.rCage + 0.04 * S), cageBotY, Math.sin(ang) * (L.rCage + 0.04 * S)];
            const pTop = [Math.cos(ang) * L.rCage, cageTopY, Math.sin(ang) * L.rCage];
            makeStrutBetween(`rtg_cage_post_${c + 1}`, pBot, pTop, 0.024 * S, matHardware, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        }
        const cageRingGeo = new THREE.TorusGeometry(L.rCage, 0.024 * S, 8, lodSeg(24, 16));
        cageRingGeo.rotateX(Math.PI * 0.5);
        const cageRing = markNamedPart(makeMesh('rtg_cage_guard_ring', cageRingGeo, matHardware));
        cageRing.position.set(0, cageTopY, 0);
        animGroup.add(cageRing);
        cageRingGeo.dispose();
    }

    // ---- 9. Structure Knob B: Asymmetric Side Telemetry Mast & Status Beacon ----
    if (hasTelemetryMast) {
        const mastBase = makeMesh('rtg_mast_base', makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.022 * S, 2, 2.5), matFrame);
        mastBase.position.set(L.mastX, L.plinthH + 0.10 * S, L.mastZ);
        animGroup.add(mastBase);

        const mastPoleGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.52 * S],
            [0.026 * S, 0.56 * S], [0.026 * S, 1.32 * S], [0, 1.32 * S]
        ], 10);
        const mastPole = markNamedPart(makeMesh('rtg_telemetry_mast', mastPoleGeo, matCasing));
        mastPole.position.set(L.mastX, L.plinthH + 0.15 * S, L.mastZ);
        animGroup.add(mastPole);
        mastPoleGeo.dispose();

        const dishGeo = makeLatheProfile([
            [0, 0], [0.05 * S, 0.015 * S], [0.13 * S, 0.055 * S],
            [0.14 * S, 0.068 * S], [0.04 * S, 0.03 * S], [0, 0.02 * S]
        ], 14);
        const dish = markNamedPart(makeMesh('rtg_telemetry_dish', dishGeo, matCasing));
        dish.position.set(L.mastX - 0.03 * S, L.plinthH + 1.18 * S, L.mastZ + 0.04 * S);
        dish.rotation.set(0.95, 0.35, 0.25);
        animGroup.add(dish);
        dishGeo.dispose();

        const beaconSocket = makeMesh('rtg_beacon_collar', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.046 * S, 0.045 * S], [0, 0.045 * S]], 10), matFrame);
        beaconSocket.position.set(L.mastX, L.plinthH + 1.45 * S, L.mastZ);
        const beaconDome = markNamedPart(makeMesh('rtg_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false));
        beaconDome.position.set(L.mastX, L.plinthH + 1.51 * S, L.mastZ);
        animGroup.add(beaconSocket, beaconDome);

        const conduitPts = [
            [L.mastX + 0.04 * S, L.plinthH + 0.16 * S, L.mastZ + 0.04 * S],
            [L.mastX * 0.65, L.plinthH + 0.12 * S, L.mastZ * 0.55],
            [-L.rCore * 0.85, L.coreBotY + 0.08 * S, -0.10 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.018 * S, 10, 8);
        animGroup.add(makeMesh('rtg_mast_conduit', conduitGeo, matFrame));
        conduitGeo.dispose();
    }

    // ---- 10. Sockets & Colliders ----
    addSocket('port_a', animGroup, [-(L.rCore + 0.25 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rCore + 0.25 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider([plinthSlab, coreCask, shroudRing, consoleBox], { name: 'col_rtg_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (hasTelemetryMast) {
        addAutoCollider(animGroup.getObjectByName('rtg_telemetry_mast') || plinthSlab, { name: 'col_rtg_mast', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    }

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