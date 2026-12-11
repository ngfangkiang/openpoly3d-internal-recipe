// Asset: sonar_buoy_array | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'sonar_buoy_array',
    name: 'Sonar Buoy Array',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'status_beacon'],
    sceneTags: ['sonar', 'buoy', 'maritime', 'harbor', 'port', 'radar', 'oceanographic', 'sensor', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coast_guard_yellow', options: ['coast_guard_yellow', 'maritime_rescue_red', 'naval_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        transducerCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasSolarArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coast Guard Sonar Buoy', values: { colorway: 'coast_guard_yellow', accentColor: '', transducerCount: 6, hasSolarArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Pod Naval Unit', values: { colorway: 'naval_slate', accentColor: '', transducerCount: 4, hasSolarArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Pod Rescue Array', values: { colorway: 'maritime_rescue_red', accentColor: '', transducerCount: 8, hasSolarArray: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Strobe Buoy', values: { colorway: 'coast_guard_yellow', accentColor: '#00E5FF', transducerCount: 6, hasSolarArray: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Low-Profile Naval Array', values: { colorway: 'naval_slate', accentColor: '#FF9E2C', transducerCount: 8, hasSolarArray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['offshore_wind_turbine', 'harbor_radar_tower', 'deep_sea_rov_drone', 'port_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coast_guard_yellow', 'maritime_rescue_red', 'naval_slate'], 'coast_guard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const transducerCount = clampInt(options.transducerCount, 4, 8, 6);
    const hasSolarArray = options.hasSolarArray !== undefined ? Boolean(options.hasSolarArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, transducerCount, hasSolarArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coast_guard_yellow: { hull: '#E5A823', housing: '#363E48', trim: '#232830', steel: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF', strobe: '#FF9E2C' },
        maritime_rescue_red: { hull: '#D44235', housing: '#3A414A', trim: '#242932', steel: '#C2CDD8', brass: '#D8A852', glow: '#FF9E2C', strobe: '#FF3B6B' },
        naval_slate: { hull: '#506070', housing: '#2E353E', trim: '#1E232A', steel: '#AEB9C6', brass: '#C99B48', glow: '#00E5FF', strobe: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.coast_guard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);
    const strobeHex = resolveHex(accentColor, pal.strobe);

    const L = strictLayout({
        S,
        transducerCount,
        hasSolarArray,
        rBallast: 0.44 * S,
        ballastH: 0.14 * S,
        sonarY: 0.36 * S,
        rSonarRing: 0.36 * S,
        hullBotY: 0.62 * S,
        hullMidY: 0.86 * S,
        deckY: 1.08 * S,
        rHull: 0.78 * S,
        rFender: 0.86 * S,
        housingW: 0.64 * S,
        housingH: 0.38 * S,
        housingD: 0.50 * S,
        slewY: 2.02 * S,
        rMastBase: 0.38 * S,
        rSlew: 0.18 * S,
        rBeacon: 0.11 * S,
        rGauge: 0.085 * S
    });

    const matHull = makeMat('mat_buoy_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.06, clearcoat: 0.24, clearcoatRoughness: 0.36,
        weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_buoy_housing', 'secondary_trim', {
        color: pal.housing, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matFender = makeMat('mat_buoy_fender', 'stone_mineral', {
        color: pal.trim, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_buoy_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_buoy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSpinMetal = makeMat('mat_buoy_spin_metal', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matSpinTrim = makeMat('mat_buoy_spin_trim', 'secondary_trim', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matSpinBrass = makeMat('mat_buoy_spin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_buoy_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38,
        depthWrite: false, side: THREE.FrontSide, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_buoy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matSpinGlow = makeMat('mat_buoy_spin_glow', 'emissive_core', {
        color: strobeHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
        emissive: strobeHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: strobeHex, dayEmissiveIntensity: 0.35, nightEmissive: strobeHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coast_guard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        const st = rHex(applied.accentColor, p.strobe);
        if (matByName.mat_buoy_hull) matByName.mat_buoy_hull.color.set(p.hull);
        if (matByName.mat_buoy_housing) matByName.mat_buoy_housing.color.set(p.housing);
        if (matByName.mat_buoy_spin_trim) matByName.mat_buoy_spin_trim.color.set(p.housing);
        if (matByName.mat_buoy_fender) matByName.mat_buoy_fender.color.set(p.trim);
        if (matByName.mat_buoy_steel) matByName.mat_buoy_steel.color.set(p.steel);
        if (matByName.mat_buoy_spin_metal) matByName.mat_buoy_spin_metal.color.set(p.steel);
        if (matByName.mat_buoy_brass) matByName.mat_buoy_brass.color.set(p.brass);
        if (matByName.mat_buoy_spin_brass) matByName.mat_buoy_spin_brass.color.set(p.brass);
        if (matByName.mat_buoy_glow) {
            matByName.mat_buoy_glow.color.set(g);
            setDayEmissive(matByName.mat_buoy_glow, g, 0.32);
            setNightEmissive(matByName.mat_buoy_glow, g, 1.50);
        }
        if (matByName.mat_buoy_spin_glow) {
            matByName.mat_buoy_spin_glow.color.set(st);
            setDayEmissive(matByName.mat_buoy_spin_glow, st, 0.35);
            setNightEmissive(matByName.mat_buoy_spin_glow, st, 1.65);
        }
    });

    // 1. Sub-Surface Ballast Base & Central Acoustic Column
    const ballastGeo = makeLatheProfile([
        [0, 0], [L.rBallast * 0.94, 0], [L.rBallast, 0.03 * S], [L.rBallast, L.ballastH - 0.02 * S],
        [L.rBallast * 0.86, L.ballastH], [0.22 * S, L.ballastH], [0.22 * S, L.hullBotY + 0.06 * S], [0, L.hullBotY + 0.06 * S]
    ], 18);
    const ballastBase = markNamedPart(makeMesh('buoy_ballast_column', ballastGeo, matHousing));
    animGroup.add(ballastBase);
    ballastGeo.dispose();

    const footPadGeo = makeRoundedBox(0.14 * S, 0.06 * S, 0.16 * S, 0.015 * S, 2, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pad = makeMesh(`buoy_ballast_bumper_${i + 1}`, footPadGeo, matFender);
        pad.position.set(Math.sin(ang) * (L.rBallast * 0.92), 0.035 * S, Math.cos(ang) * (L.rBallast * 0.92));
        pad.rotation.y = ang;
        animGroup.add(pad);
    }
    footPadGeo.dispose();

    // 4 Heavy Protective Roll-Cage Struts linking Ballast Ring to Main Hull
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pBot = [Math.sin(ang) * (L.rBallast * 0.84), L.ballastH - 0.02 * S, Math.cos(ang) * (L.rBallast * 0.84)];
        const pTop = [Math.sin(ang) * (L.rHull * 0.72), L.hullBotY + 0.08 * S, Math.cos(ang) * (L.rHull * 0.72)];
        makeStrutBetween(`buoy_cage_strut_${i + 1}`, pBot, pTop, [0.032 * S, 0.028 * S], matSteel, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
    }

    // 2. Rotating Sub-Surface Hydrophone Transducer Ring (ring_outer_pivot)
    const sonarRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.sonarY, 0], {
        role: 'sonar_scanner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubCollarGeo = makeLatheProfile([
        [0, -0.075 * S], [0.255 * S, -0.075 * S], [0.265 * S, -0.055 * S],
        [0.265 * S, 0.055 * S], [0.255 * S, 0.075 * S], [0, 0.075 * S]
    ], 16);
    sonarRingPivot.add(markNamedPart(makeMesh('buoy_sonar_collar', hubCollarGeo, matSpinTrim)));
    hubCollarGeo.dispose();

    const podBodyGeo = makeLatheProfile([
        [0, -0.085 * S], [0.052 * S, -0.085 * S], [0.062 * S, -0.06 * S],
        [0.062 * S, 0.06 * S], [0.048 * S, 0.085 * S], [0, 0.085 * S]
    ], 12);
    const podCapGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);
    for (let i = 0; i < L.transducerCount; i++) {
        const ang = (i / L.transducerCount) * Math.PI * 2;
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        makeStrutBetween(
            `buoy_hydro_arm_${i + 1}`,
            [sx * 0.22 * S, 0, cz * 0.22 * S],
            [sx * L.rSonarRing, 0, cz * L.rSonarRing],
            [0.024 * S, 0.020 * S],
            matSpinMetal,
            { embed: 0.02 * S, radialSeg: 8, parent: sonarRingPivot }
        );
        const pod = makeMesh(`buoy_hydrophone_pod_${i + 1}`, podBodyGeo, matSpinBrass);
        pod.position.set(sx * L.rSonarRing, 0, cz * L.rSonarRing);
        sonarRingPivot.add(pod);

        const emitter = makeMesh(`buoy_hydro_emitter_${i + 1}`, podCapGeo, matSpinGlow, false);
        emitter.position.set(sx * (L.rSonarRing + 0.052 * S), 0, cz * (L.rSonarRing + 0.052 * S));
        sonarRingPivot.add(emitter);
    }
    podBodyGeo.dispose();
    podCapGeo.dispose();

    // 3. Main Buoyant Float Hull & Heavy Rubber Fender Ring
    const hullGeo = makeLatheProfile([
        [0, L.hullBotY], [L.rHull * 0.62, L.hullBotY], [L.rHull * 0.90, L.hullBotY + 0.08 * S],
        [L.rHull, L.hullMidY - 0.07 * S], [L.rHull, L.hullMidY + 0.07 * S],
        [L.rHull * 0.94, L.deckY - 0.03 * S], [L.rHull * 0.86, L.deckY], [0, L.deckY]
    ], 24);
    const mainHull = markNamedPart(makeMesh('buoy_float_hull', hullGeo, matHull));
    animGroup.add(mainHull);
    hullGeo.dispose();

    const fenderGeo = makeLatheProfile([
        [L.rHull * 0.96, L.hullMidY - 0.09 * S], [L.rFender, L.hullMidY - 0.065 * S],
        [L.rFender, L.hullMidY + 0.065 * S], [L.rHull * 0.96, L.hullMidY + 0.09 * S],
        [L.rHull * 0.92, L.hullMidY + 0.06 * S], [L.rHull * 0.92, L.hullMidY - 0.06 * S],
        [L.rHull * 0.96, L.hullMidY - 0.09 * S]
    ], 24);
    const fenderRing = markNamedPart(makeMesh('buoy_fender_bumper', fenderGeo, matFender));
    animGroup.add(fenderRing);
    fenderGeo.dispose();

    const clampGeo = makeRoundedBox(0.065 * S, 0.19 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const clampMesh = makeMesh(`buoy_fender_clamp_${i + 1}`, clampGeo, matBrass);
        clampMesh.position.set(Math.sin(ang) * (L.rFender - 0.018 * S), L.hullMidY, Math.cos(ang) * (L.rFender - 0.018 * S));
        clampMesh.rotation.y = ang;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // Raised Deck Coaming Ring & Inspection Bolts
    const deckRimGeo = makeLatheProfile([
        [0, L.deckY - 0.01 * S], [L.rHull * 0.78, L.deckY - 0.01 * S],
        [L.rHull * 0.78, L.deckY + 0.032 * S], [L.rHull * 0.72, L.deckY + 0.042 * S], [0, L.deckY + 0.042 * S]
    ], 20);
    animGroup.add(makeMesh('buoy_deck_plate', deckRimGeo, matHousing));
    deckRimGeo.dispose();

    // 4. Central Telemetry Housing, Recessed Sonar Display & Rear Cooling Fins
    const housingY = L.deckY + 0.035 * S + L.housingH * 0.5;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.038 * S, 2, 2.5));
    const telemetryHousing = markNamedPart(makeMesh('buoy_telemetry_housing', housingGeo, matHousing));
    telemetryHousing.position.set(0, housingY, 0);
    animGroup.add(telemetryHousing);

    // Front Recessed Sonar Telemetry Scope (+Z)
    const screenBayGeo = makeRecessedPanel(0.38 * S, 0.23 * S, 0.055 * S, 0.028 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' });
    const screenBay = markNamedPart(makeMesh('buoy_sonar_screen_bay', screenBayGeo, matFender));
    screenBay.position.set(0, housingY + 0.01 * S, L.housingD * 0.5 + 0.014 * S);
    animGroup.add(screenBay);

    const matSonarDecal = makeCanvasDecal('mat_buoy_sonar_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.32)';
        ctx2d.lineWidth = 3;
        const cx = w * 0.34;
        const cy = h * 0.52;
        for (const r of [0.14, 0.26, 0.38]) {
            ctx2d.beginPath(); ctx2d.arc(cx, cy, h * r, 0, Math.PI * 2); ctx2d.stroke();
        }
        ctx2d.beginPath(); ctx2d.moveTo(cx - h * 0.40, cy); ctx2d.lineTo(cx + h * 0.40, cy); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy - h * 0.40); ctx2d.lineTo(cx, cy + h * 0.40); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + h * 0.28, cy - h * 0.24); ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath(); ctx2d.arc(cx + h * 0.16, cy - h * 0.12, 9, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#DCE8F2';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SONAR ACTIVE', w * 0.62, h * 0.28, w * 0.34);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('DEP 142M', w * 0.62, h * 0.50, w * 0.34);
        ctx2d.fillText('FREQ 24KHZ', w * 0.62, h * 0.72, w * 0.34);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('buoy_sonar_screen_decal', screenBay, matSonarDecal, [0.31 * S, 0.17 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.026 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear (-Z) Cooling Fins, Stencil & Flanged Umbilical Ports (Back-3/4 Detail)
    const finGeo = makeRoundedBox(0.42 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`buoy_rear_heatsink_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, L.deckY + 0.11 * S + f * 0.065 * S, -L.housingD * 0.5 - 0.022 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matStencil = makeCanvasDecal('mat_buoy_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.strokeStyle = '#E5A823';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SB-04 ARRAY', w * 0.5, h * 0.64, w - 36);
    }, { width: 256, height: 128, transparent: true });
    mountSurfaceDecal('buoy_rear_stencil', telemetryHousing, matStencil, [0.38 * S, 0.12 * S], {
        face: '-z', offsetUV: [0, 0.11 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.026 * S], [0.050 * S, 0.026 * S], [0.050 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`buoy_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.housingW * 0.5 - 0.01 * S), housingY - 0.04 * S, -0.06 * S);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 5. Hero Asymmetry: Starboard VHF Whip Antenna (+X) & Port Pressure Gauge (-X)
    const antBaseGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0], [0.045 * S, 0.04 * S], [0.030 * S, 0.09 * S], [0, 0.09 * S]
    ], 10);
    const antBase = makeMesh('buoy_vhf_base', antBaseGeo, matBrass);
    antBase.position.set(0.58 * S, L.deckY + 0.02 * S, -0.18 * S);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const whipGeo = makeTaperedTube(
        [[0.58 * S, L.deckY + 0.08 * S, -0.18 * S], [0.60 * S, L.deckY + 0.62 * S, -0.20 * S], [0.63 * S, L.deckY + 1.18 * S, -0.22 * S]],
        [0.016 * S, 0.010 * S, 0.005 * S],
        10, 8
    );
    animGroup.add(markNamedPart(makeMesh('buoy_vhf_whip', whipGeo, matSteel)));
    const whipTip = makeMesh('buoy_vhf_tip', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
    whipTip.position.set(0.63 * S, L.deckY + 1.19 * S, -0.22 * S);
    animGroup.add(whipTip);

    // Port Barometric/Depth Pressure Gauge on Riser (-X, +Z)
    makeStrutBetween(
        'buoy_gauge_riser',
        [-0.46 * S, L.deckY + 0.01 * S, 0.28 * S],
        [-0.46 * S, L.deckY + 0.23 * S, 0.28 * S],
        [0.024 * S, 0.020 * S],
        matSteel,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rGauge, -0.032 * S], [L.rGauge, 0.032 * S], [0, 0.032 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('buoy_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(-0.46 * S, L.deckY + 0.25 * S, 0.28 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_buoy_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6F2E8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#232830';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D44235';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#232830';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('buoy_pressure_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Tow-Line Recovery Shackle on Port Deck Edge
    const shackleGeo = new THREE.TorusGeometry(0.055 * S, 0.014 * S, 8, 14);
    const shackle = makeMesh('buoy_recovery_shackle', shackleGeo, matSteel);
    shackle.position.set(-0.58 * S, L.deckY + 0.045 * S, -0.14 * S);
    shackle.rotation.y = Math.PI * 0.35;
    animGroup.add(shackle);
    shackleGeo.dispose();

    // 6. Optional 3-Panel Solar Power Array (Structure Knob)
    if (L.hasSolarArray) {
        const matSolarCell = makeCanvasDecal('mat_buoy_solar_cells', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#142A4C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6EA8D8';
            ctx2d.lineWidth = 4;
            for (let x = 1; x < 4; x++) {
                ctx2d.beginPath(); ctx2d.moveTo((w * x) / 4, 8); ctx2d.lineTo((w * x) / 4, h - 8); ctx2d.stroke();
            }
            for (let y = 1; y < 3; y++) {
                ctx2d.beginPath(); ctx2d.moveTo(8, (h * y) / 3); ctx2d.lineTo(w - 8, (h * y) / 3); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#B8C4D0';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(5, 5, w - 10, h - 10);
        }, { width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.25 });

        const panelFrameGeo = makeRoundedBox(0.36 * S, 0.032 * S, 0.26 * S, 0.008 * S, 1, 2.5);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.18;
            const sx = Math.sin(ang);
            const cz = Math.cos(ang);
            const rMount = 0.64 * S;
            const panelY = L.deckY + 0.18 * S;
            makeStrutBetween(
                `buoy_solar_strut_${i + 1}`,
                [sx * 0.48 * S, L.deckY + 0.02 * S, cz * 0.48 * S],
                [sx * rMount, panelY - 0.015 * S, cz * rMount],
                [0.022 * S, 0.018 * S],
                matSteel,
                { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
            const panelGroup = new THREE.Group();
            panelGroup.name = `buoy_solar_unit_${i + 1}`;
            panelGroup.position.set(sx * rMount, panelY, cz * rMount);
            panelGroup.rotation.order = 'YXZ';
            panelGroup.rotation.y = ang;
            panelGroup.rotation.x = 0.42;
            const frame = makeMesh(`buoy_solar_panel_${i + 1}`, panelFrameGeo, matHousing);
            panelGroup.add(frame);
            mountSurfaceDecal(`buoy_solar_cells_${i + 1}`, frame, matSolarCell, [0.32 * S, 0.22 * S], {
                face: '+y', surfaceOffset: 0.0045 * S, parent: panelGroup
            });
            animGroup.add(panelGroup);
        }
        panelFrameGeo.dispose();
    }

    // 7. Upper 3-Leg Lattice Tripod Mast & Slew-Ring Pedestal
    const mastFootGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.035 * S], [0.038 * S, 0.055 * S], [0, 0.055 * S]
    ], 10);
    const mastTopY = L.slewY - 0.06 * S;
    const mastBaseY = L.deckY + 0.035 * S;
    const midBraceY = mastBaseY + (mastTopY - mastBaseY) * 0.56;
    const legPtsMid = [];
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI;
        const bx = Math.sin(ang) * L.rMastBase;
        const bz = Math.cos(ang) * L.rMastBase;
        const tx = Math.sin(ang) * (L.rSlew * 0.72);
        const tz = Math.cos(ang) * (L.rSlew * 0.72);
        const foot = makeMesh(`buoy_mast_foot_${i + 1}`, mastFootGeo, matBrass);
        foot.position.set(bx, mastBaseY, bz);
        animGroup.add(foot);
        makeStrutBetween(
            `buoy_mast_leg_${i + 1}`,
            [bx, mastBaseY + 0.02 * S, bz],
            [tx, mastTopY + 0.02 * S, tz],
            [0.028 * S, 0.022 * S],
            matSteel,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        const t = 0.56;
        legPtsMid.push([bx + (tx - bx) * t, midBraceY, bz + (tz - bz) * t]);
    }
    mastFootGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const next = (i + 1) % 3;
        makeStrutBetween(`buoy_mast_brace_${i + 1}`, legPtsMid[i], legPtsMid[next], [0.015 * S, 0.015 * S], matHousing, {
            embed: 0.018 * S, radialSeg: 6, parent: animGroup
        });
    }

    const slewPedestalGeo = makeLatheProfile([
        [0, mastTopY - 0.04 * S], [L.rSlew, mastTopY - 0.04 * S],
        [L.rSlew, L.slewY - 0.01 * S], [L.rSlew * 0.84, L.slewY + 0.01 * S], [0, L.slewY + 0.01 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('buoy_slew_pedestal', slewPedestalGeo, matHousing)));
    slewPedestalGeo.dispose();

    // 8. Rotating Top Radar/Sonar Beacon Head (rotor_pivot — all child materials use aoAxis: 'radial_y')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.slewY, 0], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorHubGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew * 0.80, -0.02 * S], [L.rSlew * 0.84, 0.02 * S],
        [L.rSlew * 0.72, 0.14 * S], [0, 0.14 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('buoy_rotor_hub', rotorHubGeo, matSpinTrim)));
    rotorHubGeo.dispose();

    // Symmetric Twin-Wing Radar/Acoustic Scanner Bar (0% eccentricity)
    const scannerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.068 * S, 0.088 * S, 0.016 * S, 2, 2.5));
    const scannerBar = markNamedPart(makeMesh('buoy_radar_bar', scannerBarGeo, matSpinMetal));
    scannerBar.position.set(0, 0.065 * S, 0);
    rotorPivot.add(scannerBar);

    const dishWingGeo = makeCurvedPatch(0.20 * S, 0.12 * S, 0.020 * S, 1.8 / S, 0.6 / S, { segX: 8, segY: 6, oval: 0.3 });
    for (const sgn of [-1, 1]) {
        const wing = makeMesh(`buoy_scanner_reflector_${sgn > 0 ? 'l' : 'r'}`, dishWingGeo, matSpinBrass);
        wing.position.set(sgn * 0.36 * S, 0.065 * S, 0);
        wing.rotation.y = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        rotorPivot.add(wing);
    }
    dishWingGeo.dispose();

    // Top Navigation Strobe Lantern (Opaque Core + Glass Dome + Brass Cap)
    const lanternBaseGeo = makeLatheProfile([
        [0, 0.12 * S], [0.115 * S, 0.12 * S], [0.115 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    rotorPivot.add(makeMesh('buoy_lantern_base', lanternBaseGeo, matSpinBrass));
    lanternBaseGeo.dispose();

    const strobeCore = makeMesh('buoy_strobe_core', new THREE.SphereGeometry(0.068 * S, 12, 10), matSpinGlow, false);
    strobeCore.position.set(0, 0.24 * S, 0);
    rotorPivot.add(strobeCore);

    const domeGeo = makeLatheProfile([
        [0, 0.155 * S], [L.rBeacon, 0.155 * S], [L.rBeacon, 0.27 * S],
        [L.rBeacon * 0.78, 0.33 * S], [0, 0.345 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('buoy_strobe_dome', domeGeo, matGlass, false)));
    domeGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0.325 * S], [0.062 * S, 0.325 * S], [0.048 * S, 0.355 * S], [0.012 * S, 0.44 * S], [0, 0.45 * S]
    ], 12);
    rotorPivot.add(makeMesh('buoy_lightning_finial', capGeo, matSpinBrass));
    capGeo.dispose();

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.housingW * 0.5 + 0.085 * S), housingY - 0.04 * S, -0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.085 * S, housingY - 0.04 * S, -0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_beacon', rotorPivot, [0, 0.24 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([ballastBase, mainHull, fenderRing, telemetryHousing], { name: 'col_buoy_hull', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([rotorPivot], { name: 'col_buoy_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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