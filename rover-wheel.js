// Asset: rover_wheel | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Planetary rover wheel assembly with rotary flexure-spoke hub, rocker-bogie suspension knuckle,
// hydraulic damper, brake caliper, umbilical ports, and optional dust fender + terrain LiDAR pod.

export const meta = {
    id: 'rover_wheel',
    name: 'Planetary Rover Wheel',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['rover', 'wheel', 'space', 'mars', 'lunar', 'planetary', 'suspension', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mars_titanium', options: ['mars_titanium', 'lunar_gold', 'deep_space_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        grouserCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        spokeCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasFenderGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mars Titanium Drive', values: { colorway: 'mars_titanium', accentColor: '', grouserCount: 12, spokeCount: 6, hasFenderGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout Wheel', values: { colorway: 'deep_space_slate', accentColor: '', grouserCount: 8, spokeCount: 4, hasFenderGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Lunar Bogie', values: { colorway: 'lunar_gold', accentColor: '', grouserCount: 16, spokeCount: 8, hasFenderGuard: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'mars_titanium', accentColor: '#00E5FF', grouserCount: 14, spokeCount: 6, hasFenderGuard: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Rim Gold Alloy', values: { colorway: 'lunar_gold', accentColor: '#FF9E2C', grouserCount: 10, spokeCount: 8, hasFenderGuard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lunar_rover_chassis', 'mars_habitat_airlock', 'space_solar_array', 'orbital_telemetry_dish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mars_titanium', 'lunar_gold', 'deep_space_slate'], 'mars_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const grouserCount = clampInt(options.grouserCount, 8, 16, 12);
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasFenderGuard = options.hasFenderGuard !== undefined ? Boolean(options.hasFenderGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, grouserCount, spokeCount, hasFenderGuard, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mars_titanium: { tread: '#2C313A', rim: '#C2CDD8', hubDark: '#3E4652', brass: '#D4A24C', fender: '#E6ECEF', caliper: '#C93B4B', glow: '#00E5FF' },
        lunar_gold: { tread: '#30343B', rim: '#D6AE5C', hubDark: '#39404A', brass: '#E8C56E', fender: '#F0ECE2', caliper: '#2F6FD6', glow: '#FF9E2C' },
        deep_space_slate: { tread: '#252930', rim: '#9BA7B6', hubDark: '#323844', brass: '#C79646', fender: '#4B5563', caliper: '#E06D32', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.mars_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        grouserCount,
        spokeCount,
        hasFenderGuard,
        rWheel: 0.48 * S,
        rRimInner: 0.34 * S,
        rHub: 0.145 * S,
        rDisc: 0.205 * S,
        rAxle: 0.082 * S,
        rTurret: 0.115 * S,
        grouserH: 0.036 * S,
        axleY: 0.505 * S,
        wheelW: 0.38 * S,
        halfW: 0.19 * S,
        yokeX: -0.34 * S,
        yokeTopY: 1.135 * S,
        turretX: -0.05 * S
    });

    const matTread = makeMat('mat_wheel_tread', 'primary_surface', {
        color: pal.tread, roughness: 0.86, metalness: 0.06, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_wheel_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matHubSpin = makeMat('mat_wheel_hub_spin', 'metal_hardware', {
        color: pal.hubDark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines', aoAxis: 'radial_x'
    });
    const matBrassSpin = makeMat('mat_wheel_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matHubDark = makeMat('mat_wheel_hub_dark', 'metal_hardware', {
        color: pal.hubDark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFender = makeMat('mat_wheel_fender', 'secondary_trim', {
        color: pal.fender, roughness: 0.46, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matCaliper = makeMat('mat_wheel_caliper', 'secondary_trim', {
        color: pal.caliper, roughness: 0.38, metalness: 0.28, hdrMetalness: 0.52
    });
    const matBeacon = makeMat('mat_wheel_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mars_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wheel_tread) matByName.mat_wheel_tread.color.set(p.tread);
        if (matByName.mat_wheel_rim) matByName.mat_wheel_rim.color.set(p.rim);
        if (matByName.mat_wheel_hub_spin) matByName.mat_wheel_hub_spin.color.set(p.hubDark);
        if (matByName.mat_wheel_hub_dark) matByName.mat_wheel_hub_dark.color.set(p.hubDark);
        if (matByName.mat_wheel_brass_spin) matByName.mat_wheel_brass_spin.color.set(p.brass);
        if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
        if (matByName.mat_wheel_fender) matByName.mat_wheel_fender.color.set(p.fender);
        if (matByName.mat_wheel_caliper) matByName.mat_wheel_caliper.color.set(p.caliper);
        if (matByName.mat_wheel_beacon) {
            matByName.mat_wheel_beacon.color.set(g);
            setDayEmissive(matByName.mat_wheel_beacon, g, 0.30);
            setNightEmissive(matByName.mat_wheel_beacon, g, 1.55);
        }
    });

    const wheelSeg = lodSeg(26, 16);
    const hubSeg = lodSeg(18, 12);

    // ---- 1. Spinning Planetary Wheel Assembly (rotor_pivot, X-axis roll) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'wheel_roll',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const tireProfile = [
        [L.rRimInner, -L.halfW * 0.92],
        [L.rWheel - 0.032 * S, -L.halfW],
        [L.rWheel, -L.halfW * 0.86],
        [L.rWheel, L.halfW * 0.86],
        [L.rWheel - 0.032 * S, L.halfW],
        [L.rRimInner, L.halfW * 0.92],
        [L.rRimInner, -L.halfW * 0.92]
    ];
    const tireGeo = makeLatheProfile(tireProfile, wheelSeg);
    tireGeo.rotateZ(-Math.PI * 0.5);
    const tireDrum = markNamedPart(makeMesh('rover_tire_drum', tireGeo, matTread));
    rotorPivot.add(tireDrum);
    tireGeo.dispose();

    const innerRimProfile = [
        [L.rRimInner - 0.026 * S, -L.halfW * 0.84],
        [L.rRimInner + 0.010 * S, -L.halfW * 0.84],
        [L.rRimInner + 0.010 * S, L.halfW * 0.84],
        [L.rRimInner - 0.026 * S, L.halfW * 0.84],
        [L.rRimInner - 0.026 * S, -L.halfW * 0.84]
    ];
    const innerRimGeo = makeLatheProfile(innerRimProfile, wheelSeg);
    innerRimGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('rover_inner_rim_ring', innerRimGeo, matRim)));
    innerRimGeo.dispose();

    for (const sgn of [-1, 1]) {
        const xIn = sgn * (L.halfW - 0.014 * S);
        const xOut = sgn * (L.halfW + 0.016 * S);
        const ringPts = [
            [L.rRimInner - 0.018 * S, Math.min(xIn, xOut)],
            [L.rRimInner + 0.048 * S, Math.min(xIn, xOut)],
            [L.rRimInner + 0.048 * S, Math.max(xIn, xOut)],
            [L.rRimInner - 0.018 * S, Math.max(xIn, xOut)],
            [L.rRimInner - 0.018 * S, Math.min(xIn, xOut)]
        ];
        const ringGeo = makeLatheProfile(ringPts, wheelSeg);
        ringGeo.rotateZ(-Math.PI * 0.5);
        rotorPivot.add(makeMesh(`rover_beadlock_ring_${sgn > 0 ? 'out' : 'in'}`, ringGeo, matRim));
        ringGeo.dispose();
    }

    const grouserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW * 0.84, L.grouserH, 0.048 * S, 0.008 * S, 1, 2.5));
    const rGrouser = L.rWheel + 0.006 * S;
    for (let i = 0; i < L.grouserCount; i++) {
        const a = (i / L.grouserCount) * Math.PI * 2;
        const grouser = makeMesh(`rover_grouser_${i + 1}`, grouserGeo, i % 2 === 0 ? matRim : matHubSpin);
        grouser.position.set(0, Math.cos(a) * rGrouser, Math.sin(a) * rGrouser);
        grouser.rotation.set(a, (i % 2 === 0 ? 1 : -1) * 0.16, 0);
        rotorPivot.add(grouser);
    }
    grouserGeo.dispose();

    const lugGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < L.spokeCount; i++) {
        const a = (i / L.spokeCount) * Math.PI * 2;
        const r0 = L.rHub * 0.84;
        const r1 = L.rRimInner - 0.004 * S;
        const spokePts = [];
        const samples = 7;
        for (let k = 0; k <= samples; k++) {
            const t = k / samples;
            const r = r0 + (r1 - r0) * t;
            const sBend = Math.sin(t * Math.PI * 2) * 0.16 + t * 0.18;
            const ang = a + sBend;
            const xOff = 0.024 * S * (1 - t * 0.45);
            spokePts.push([xOff, Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        const spokeGeo = makeTaperedTube(spokePts, [0.026 * S, 0.022 * S, 0.020 * S, 0.024 * S], 10, 6, {
            profile: 'rect', aspect: 0.55, widthHint: [1, 0, 0]
        });
        rotorPivot.add(makeMesh(`rover_flex_spoke_${i + 1}`, spokeGeo, matRim));
        spokeGeo.dispose();

        const angEnd = a + 0.18;
        const lug = makeMesh(`rover_spoke_lug_${i + 1}`, lugGeo, matHubSpin);
        lug.position.set(0.012 * S, Math.cos(angEnd) * (L.rRimInner - 0.018 * S), Math.sin(angEnd) * (L.rRimInner - 0.018 * S));
        lug.rotation.x = angEnd;
        rotorPivot.add(lug);
    }
    lugGeo.dispose();

    const hubMotorProfile = [
        [0, -L.halfW * 0.78],
        [L.rHub * 0.92, -L.halfW * 0.78],
        [L.rHub, -L.halfW * 0.68],
        [L.rHub, L.halfW * 0.52],
        [L.rHub * 0.90, L.halfW * 0.62],
        [0, L.halfW * 0.62]
    ];
    const hubMotorGeo = makeLatheProfile(hubMotorProfile, hubSeg);
    hubMotorGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('rover_hub_motor', hubMotorGeo, matHubSpin)));
    hubMotorGeo.dispose();

    const hubcapProfile = [
        [0, L.halfW * 0.50],
        [L.rHub * 1.06, L.halfW * 0.50],
        [L.rHub * 1.06, L.halfW * 0.76],
        [L.rHub * 0.78, L.halfW + 0.036 * S],
        [L.rHub * 0.62, L.halfW + 0.052 * S],
        [0, L.halfW + 0.052 * S]
    ];
    const hubcapGeo = makeLatheProfile(hubcapProfile, hubSeg);
    hubcapGeo.rotateZ(-Math.PI * 0.5);
    const hubcapOuter = markNamedPart(makeMesh('rover_hubcap_outer', hubcapGeo, matRim));
    rotorPivot.add(hubcapOuter);
    hubcapGeo.dispose();

    const matHubDecal = makeCanvasDecal('mat_rover_hub_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2029';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0.3, Math.PI * 1.7); ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RV-06', w * 0.5, h * 0.5, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('rover_hubcap_emblem', hubcapOuter, matHubDecal, [0.15 * S, 0.15 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorPivot
    });

    const hubBoltGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const bolt = makeMesh(`rover_hub_bolt_${i + 1}`, hubBoltGeo, matBrassSpin);
        bolt.position.set(L.halfW * 0.78, Math.cos(a) * (L.rHub * 0.88), Math.sin(a) * (L.rHub * 0.88));
        bolt.rotation.x = a;
        rotorPivot.add(bolt);
    }
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rivet = makeMesh(`rover_beadlock_bolt_${i + 1}`, hubBoltGeo, matBrassSpin);
        rivet.position.set(L.halfW + 0.015 * S, Math.cos(a) * (L.rRimInner + 0.016 * S), Math.sin(a) * (L.rRimInner + 0.016 * S));
        rivet.rotation.x = a;
        rotorPivot.add(rivet);
    }
    hubBoltGeo.dispose();

    const discProfile = [
        [0, -L.halfW * 0.74],
        [L.rDisc, -L.halfW * 0.74],
        [L.rDisc, -L.halfW * 0.60],
        [0, -L.halfW * 0.60]
    ];
    const discGeo = makeLatheProfile(discProfile, hubSeg);
    discGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('rover_brake_disc', discGeo, matRim)));
    discGeo.dispose();

    // ---- 2. Static Rocker-Bogie Suspension Knuckle & Actuators (animGroup) ----
    const axleHousingProfile = [
        [0, L.yokeX - 0.04 * S],
        [L.rAxle * 1.38, L.yokeX - 0.04 * S],
        [L.rAxle * 1.38, L.yokeX + 0.06 * S],
        [L.rAxle, L.yokeX + 0.08 * S],
        [L.rAxle, -L.halfW * 0.44],
        [0, -L.halfW * 0.44]
    ];
    const axleGeo = makeLatheProfile(axleHousingProfile, hubSeg);
    axleGeo.rotateZ(-Math.PI * 0.5);
    const axleHousing = markNamedPart(makeMesh('rover_axle_housing', axleGeo, matHubDark));
    axleHousing.position.set(0, L.axleY, 0);
    animGroup.add(axleHousing);
    axleGeo.dispose();

    const yokeH = L.yokeTopY - (L.axleY - 0.11 * S);
    const bogieYoke = markNamedPart(makeMesh('rover_bogie_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, yokeH, 0.22 * S, 0.026 * S, 2, 2.5)), matFender));
    bogieYoke.position.set(L.yokeX, (L.axleY - 0.11 * S) + yokeH * 0.5, 0);
    animGroup.add(bogieYoke);

    const shoulderLen = Math.abs(L.turretX - L.yokeX) + 0.14 * S;
    const yokeShoulder = markNamedPart(makeMesh('rover_yoke_shoulder', bakeConvexEdgeHighlight(makeRoundedBox(shoulderLen, 0.12 * S, 0.19 * S, 0.024 * S, 2, 2.5)), matHubDark));
    yokeShoulder.position.set((L.yokeX + L.turretX) * 0.5, L.yokeTopY, 0);
    animGroup.add(yokeShoulder);

    const turretProfile = [
        [0, 0],
        [L.rTurret * 1.18, 0],
        [L.rTurret * 1.18, 0.045 * S],
        [L.rTurret, 0.055 * S],
        [L.rTurret, 0.165 * S],
        [L.rTurret * 1.24, 0.175 * S],
        [L.rTurret * 1.24, 0.215 * S],
        [0, 0.215 * S]
    ];
    const kingpinTurret = markNamedPart(makeMesh('rover_kingpin_turret', makeLatheProfile(turretProfile, hubSeg), matHubDark));
    kingpinTurret.position.set(L.turretX, L.yokeTopY + 0.03 * S, 0);
    animGroup.add(kingpinTurret);

    const kingpinBoltGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const kBolt = makeMesh(`rover_kingpin_bolt_${i + 1}`, kingpinBoltGeo, matBrass);
        kBolt.position.set(L.turretX + Math.cos(a) * (L.rTurret * 0.88), L.yokeTopY + 0.25 * S, Math.sin(a) * (L.rTurret * 0.88));
        animGroup.add(kBolt);
    }
    kingpinBoltGeo.dispose();

    makeStrutBetween('rover_wishbone_strut_f',
        [L.yokeX + 0.02 * S, L.axleY + 0.22 * S, 0.08 * S],
        [L.turretX - 0.04 * S, L.yokeTopY - 0.02 * S, 0.06 * S],
        [0.026 * S, 0.022 * S], matHubDark, { embed: 0.025 * S, parent: animGroup }
    );
    makeStrutBetween('rover_wishbone_strut_r',
        [L.yokeX + 0.02 * S, L.axleY + 0.22 * S, -0.08 * S],
        [L.turretX - 0.04 * S, L.yokeTopY - 0.02 * S, -0.06 * S],
        [0.026 * S, 0.022 * S], matHubDark, { embed: 0.025 * S, parent: animGroup }
    );

    const shockBasePos = [L.yokeX - 0.05 * S, L.axleY + 0.02 * S, -0.14 * S];
    const shockTopPos = [L.yokeX - 0.05 * S, L.yokeTopY - 0.08 * S, -0.11 * S];
    makeStrutBetween('rover_shock_rod', shockBasePos, shockTopPos, [0.018 * S, 0.018 * S], matBrass, { embed: 0.02 * S, parent: animGroup });
    const shockMidY = (shockBasePos[1] + shockTopPos[1]) * 0.5;
    const shockCyl = markNamedPart(makeMesh('rover_shock_cyl', makeLatheProfile([[0, -0.12 * S], [0.042 * S, -0.12 * S], [0.042 * S, 0.12 * S], [0, 0.12 * S]], 12), matHubDark));
    shockCyl.position.set(L.yokeX - 0.05 * S, shockMidY + 0.06 * S, -0.125 * S);
    animGroup.add(shockCyl);

    const springCoilGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14);
    springCoilGeo.rotateX(Math.PI * 0.5);
    for (let c = 0; c < 4; c++) {
        const coil = makeMesh(`rover_shock_coil_${c + 1}`, springCoilGeo, matCaliper);
        coil.position.set(L.yokeX - 0.05 * S, L.axleY + 0.12 * S + c * 0.048 * S, -0.132 * S);
        animGroup.add(coil);
    }
    springCoilGeo.dispose();

    const brakeCaliper = markNamedPart(makeMesh('rover_brake_caliper', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.125 * S, 0.11 * S, 0.016 * S, 2, 2.5)), matCaliper));
    brakeCaliper.position.set(-L.halfW * 0.67, L.axleY + 0.03 * S, -L.rDisc * 0.80);
    animGroup.add(brakeCaliper);
    makeStrutBetween('rover_caliper_bracket',
        [L.yokeX + 0.04 * S, L.axleY + 0.02 * S, -0.06 * S],
        [-L.halfW * 0.67, L.axleY + 0.03 * S, -L.rDisc * 0.78],
        [0.026 * S, 0.022 * S], matHubDark, { embed: 0.02 * S, parent: animGroup }
    );

    const umbilicalBox = markNamedPart(makeMesh('rover_umbilical_box', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.20 * S, 0.020 * S, 2, 2.5)), matHubDark));
    umbilicalBox.position.set(L.yokeX - 0.095 * S, L.axleY + 0.24 * S, 0.03 * S);
    animGroup.add(umbilicalBox);

    const matGauge = makeCanvasDecal('mat_rover_torque_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.75, h * 0.28); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('rover_torque_gauge', umbilicalBox, matGauge, [0.13 * S, 0.13 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeBezelGeo = new THREE.TorusGeometry(0.068 * S, 0.010 * S, 8, 16);
    gaugeBezelGeo.rotateY(Math.PI * 0.5);
    const gaugeBezel = makeMesh('rover_gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeBezel.position.set(L.yokeX - 0.152 * S, L.axleY + 0.24 * S, 0.03 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const flangeProfile = [
        [0.022 * S, 0], [0.056 * S, 0], [0.056 * S, 0.022 * S],
        [0.038 * S, 0.022 * S], [0.038 * S, 0.082 * S], [0.022 * S, 0.082 * S], [0.022 * S, 0]
    ];
    const flangeGeo = makeLatheProfile(flangeProfile, 12);
    for (const [idx, sz] of [-1, 1].entries()) {
        const port = makeMesh(`rover_pipe_flange_${idx === 0 ? 'a' : 'b'}`, flangeGeo, matBrass);
        port.rotation.x = sz * Math.PI * 0.5;
        port.position.set(L.yokeX - 0.095 * S, L.axleY + 0.24 * S, 0.03 * S + sz * 0.095 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const beaconBase = makeMesh('rover_beacon_base', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.026 * S], [0.032 * S, 0.040 * S], [0, 0.040 * S]], 10), matHubDark);
    beaconBase.position.set(L.yokeX - 0.095 * S, L.axleY + 0.355 * S, 0.03 * S);
    const statusBeacon = markNamedPart(makeMesh('rover_status_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matBeacon, false));
    statusBeacon.position.set(L.yokeX - 0.095 * S, L.axleY + 0.398 * S, 0.03 * S);
    animGroup.add(beaconBase, statusBeacon);

    // ---- 3. Optional Dust Fender & Terrain LiDAR Pod (Structure Knob) ----
    if (L.hasFenderGuard) {
        const rFender = L.rWheel + 0.082 * S;
        const fenderPts = [];
        const arcSteps = 10;
        const maxArc = 0.96;
        for (let k = 0; k <= arcSteps; k++) {
            const ang = -maxArc + (2 * maxArc * k) / arcSteps;
            fenderPts.push([0, L.axleY + Math.cos(ang) * rFender, Math.sin(ang) * rFender]);
        }
        const fenderGeo = makeTaperedTube(fenderPts, 0.036 * S, 14, 6, {
            profile: 'rect', aspect: (L.wheelW * 1.06) / (0.072 * S), normalHint: [1, 0, 0]
        });
        const fenderArch = markNamedPart(makeMesh('rover_fender_arch', fenderGeo, matFender));
        animGroup.add(fenderArch);
        fenderGeo.dispose();

        makeStrutBetween('rover_fender_stay_f',
            [L.turretX, L.yokeTopY - 0.01 * S, 0.05 * S],
            [0, L.axleY + Math.cos(0.42) * rFender, Math.sin(0.42) * rFender],
            [0.020 * S, 0.018 * S], matHubDark, { embed: 0.02 * S, parent: animGroup }
        );
        makeStrutBetween('rover_fender_stay_r',
            [L.turretX, L.yokeTopY - 0.01 * S, -0.05 * S],
            [0, L.axleY + Math.cos(-0.42) * rFender, Math.sin(-0.42) * rFender],
            [0.020 * S, 0.018 * S], matHubDark, { embed: 0.02 * S, parent: animGroup }
        );

        const lidarAng = 0.78;
        const lidarPod = markNamedPart(makeMesh('rover_fender_lidar', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.068 * S, 0.095 * S, 0.014 * S, 2, 2.5)), matHubDark));
        lidarPod.position.set(0.06 * S, L.axleY + Math.cos(lidarAng) * (rFender + 0.034 * S), Math.sin(lidarAng) * (rFender + 0.034 * S));
        lidarPod.rotation.x = lidarAng * 0.75;
        animGroup.add(lidarPod);

        const lidarLens = makeMesh('rover_lidar_lens', new THREE.SphereGeometry(0.022 * S, 10, 8), matBeacon, false);
        lidarLens.position.set(0.06 * S, L.axleY + Math.cos(lidarAng) * (rFender + 0.038 * S) - 0.008 * S, Math.sin(lidarAng) * (rFender + 0.038 * S) + 0.044 * S);
        animGroup.add(lidarLens);
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('port_a', animGroup, [L.yokeX - 0.095 * S, L.axleY + 0.24 * S, 0.03 * S - 0.175 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.yokeX - 0.095 * S, L.axleY + 0.24 * S, 0.03 * S + 0.175 * S], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(rotorPivot, { name: 'col_rover_wheel_drum', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    addAutoCollider([bogieYoke, yokeShoulder, kingpinTurret], { name: 'col_rover_bogie_arm', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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