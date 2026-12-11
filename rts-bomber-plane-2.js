// Asset: rts_bomber_plane | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical RTS Bomber Plane with open-bay cockpit, hydraulic canopy, twin turbofans, dorsal turret, bomb bay & retractable tricycle gear.

export const meta = {
    id: 'rts_bomber_plane',
    name: 'RTS Tactical Bomber Plane',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_canopy', 'retractable_gear', 'bomb_bay', 'articulated_turret'],
    sceneTags: ['aircraft', 'bomber', 'rts', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'arctic_stealth', 'desert_storm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.4, step: 0.5 },
        ordnanceLoadout: { type: 'select', group: 'structure', default: 'heavy_bombs', options: ['heavy_bombs', 'cruise_missiles', 'clean_recon'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Tactical Bomber', values: { colorway: 'olive_drab', accentColor: '', wingSpan: 6.4, ordnanceLoadout: 'heavy_bombs', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Recon Scout', values: { colorway: 'desert_storm', accentColor: '', wingSpan: 5.4, ordnanceLoadout: 'clean_recon', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Payload Open', values: { colorway: 'olive_drab', accentColor: '', wingSpan: 7.4, ordnanceLoadout: 'heavy_bombs', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Stealth Strike', values: { colorway: 'arctic_stealth', accentColor: '#00E5FF', wingSpan: 6.4, ordnanceLoadout: 'cruise_missiles', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Cruise Striker', values: { colorway: 'desert_storm', accentColor: '#FF9E2C', wingSpan: 6.9, ordnanceLoadout: 'cruise_missiles', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_interceptor_jet', 'rts_airfield_runway', 'rts_radar_truck', 'rts_aa_missile_battery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        makeFuselageCockpitSection, buildAircraftCockpit, buildVehicleCanopy,
        buildTelescopingPiston, buildElevatedTurret, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'arctic_stealth', 'desert_storm'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 5.4, 7.4, 6.4);
    const ordnanceLoadout = pick(options.ordnanceLoadout, ['heavy_bombs', 'cruise_missiles', 'clean_recon'], 'heavy_bombs');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, ordnanceLoadout, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { body: '#55644E', trim: '#323930', accent: '#D4A24C', stripe: '#E0C068', ordnance: '#3E4A3A', glow: '#FF9E2C' },
        arctic_stealth: { body: '#667484', trim: '#28303B', accent: '#8FA2B8', stripe: '#DCE8F5', ordnance: '#353E4A', glow: '#00E5FF' },
        desert_storm: { body: '#B89E76', trim: '#4A3F32', accent: '#C95B3B', stripe: '#F0DEC0', ordnance: '#5C5040', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);
    const rl = roleProfile.roughnessLadder;

    const L = strictLayout({
        S,
        wingSpanL: wingSpan * S,
        halfSpan: wingSpan * 0.5 * S,
        fuselageHalfL: 2.65 * S,
        fuselageHalfW: 0.62 * S,
        bellyY: 0.68 * S,
        beltlineY: 1.24 * S,
        cockpitW: 0.78 * S,
        cockpitHalfW: 0.39 * S,
        cockpitFrontZ: 1.62 * S,
        cockpitRearZ: 0.38 * S,
        tubDepth: 0.34 * S,
        wingRootY: 0.96 * S,
        wingTipY: 1.10 * S,
        nacelleX: 1.30 * S,
        nacelleY: 0.82 * S,
        nacelleZ: 0.14 * S,
        rNacelle: 0.25 * S,
        rWheel: 0.24 * S,
        tireW: 0.14 * S,
        rNoseWheel: 0.19 * S,
        noseTireW: 0.12 * S,
        noseGearZ: 1.88 * S,
        mainGearZ: -0.24 * S,
        mainGearX: 1.30 * S,
        turretZ: -0.68 * S,
        tailZ: -2.18 * S,
        finBaseY: 1.18 * S,
        finTopY: 2.38 * S
    });

    const matBody = makeMat('mat_bomber_body', 'primary_surface', {
        color: pal.body, roughness: clamp(rl.armorOrPaint + 0.14, 0.38, 0.56, 0.44), metalness: 0.22,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bomber_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.18, microKind: 'carbon_weave'
    });
    const matAccent = makeMat('mat_bomber_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.46, metalness: 0.24
    });
    const matDarkMetal = makeMat('mat_bomber_dark_metal', 'metal_hardware', {
        color: '#363D46', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_bomber_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_bomber_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matOrdnance = makeMat('mat_bomber_ordnance', 'secondary_trim', {
        color: pal.ordnance, roughness: 0.56, metalness: 0.20, microKind: 'panel_lines'
    });
    const matSeat = makeMat('mat_bomber_seat', 'secondary_trim', {
        color: '#2A2F36', roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_bomber_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bomber_rim', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bomber_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_bomber_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_bomber_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_bomber_nav_red', 'emissive_core', {
        color: '#FF2D3E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2D3E', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FF2D3E', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2D3E', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_bomber_nav_green', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.28,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const roundelMat = makeCanvasDecal('decal_wing_roundel', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B34';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = pal.stripe; ctx.lineWidth = w * 0.07;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const a1 = -Math.PI * 0.5 + (i * 2 * Math.PI) / 5;
            const a2 = a1 + Math.PI / 5;
            const x1 = cx + Math.cos(a1) * r * 0.56, y1 = cy + Math.sin(a1) * r * 0.56;
            const x2 = cx + Math.cos(a2) * r * 0.24, y2 = cy + Math.sin(a2) * r * 0.24;
            if (i === 0) ctx.moveTo(x1, y1); else ctx.lineTo(x1, y1);
            ctx.lineTo(x2, y2);
        }
        ctx.closePath(); ctx.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42 });

    const tailCodeMat = makeCanvasDecal('decal_tail_code', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(w * 0.06, h * 0.14, w * 0.88, h * 0.12);
        ctx.fillRect(w * 0.06, h * 0.78, w * 0.88, h * 0.08);
        ctx.fillStyle = pal.stripe;
        ctx.font = `900 ${Math.round(h * 0.44)}px sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('B-42', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.44 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bomber_body) matByName.mat_bomber_body.color.set(p.body);
        if (matByName.mat_bomber_trim) matByName.mat_bomber_trim.color.set(p.trim);
        if (matByName.mat_bomber_accent) matByName.mat_bomber_accent.color.set(p.accent);
        if (matByName.mat_bomber_ordnance) matByName.mat_bomber_ordnance.color.set(p.ordnance);
        if (matByName.mat_bomber_glow) {
            matByName.mat_bomber_glow.color.set(gx);
            setDayEmissive(matByName.mat_bomber_glow, gx, 0.35);
            setNightEmissive(matByName.mat_bomber_glow, gx, 1.6);
        }
    });

    // 1. Single-Root Fuselage Pivot & Open-Bay Fuselage Loft
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-12, 12] }
    }));

    const zMin = -L.fuselageHalfL, zMax = L.fuselageHalfL;
    const zToT = (z) => clamp((z - zMin) / (zMax - zMin), 0, 1, 0.5);
    const cockpitFloorY = L.beltlineY - L.tubDepth;
    const fuseStations = [
        { t: 0.0, profile: makeFuselageCockpitSection(0.14 * S, 1.06 * S, null, 0.90 * S, 0.06 * S, { closed: true, crownY: 1.12 * S }) },
        { t: zToT(-2.12 * S), profile: makeFuselageCockpitSection(0.36 * S, 1.18 * S, null, 0.78 * S, 0.16 * S, { closed: true, crownY: 1.25 * S }) },
        { t: zToT(-1.05 * S), profile: makeFuselageCockpitSection(0.58 * S, L.beltlineY, null, L.bellyY, 0.32 * S, { closed: true, crownY: 1.32 * S }) },
        { t: zToT(0.12 * S), profile: makeFuselageCockpitSection(L.fuselageHalfW, L.beltlineY, null, L.bellyY, 0.38 * S, { closed: true, crownY: 1.32 * S }) },
        { t: zToT(L.cockpitRearZ - 0.08 * S), profile: makeFuselageCockpitSection(L.fuselageHalfW, L.beltlineY, null, L.bellyY, L.cockpitHalfW, { closed: true, crownY: L.beltlineY + 0.02 * S }) },
        { t: zToT(L.cockpitRearZ + 0.02 * S), profile: makeFuselageCockpitSection(0.61 * S, L.beltlineY, cockpitFloorY, L.bellyY, L.cockpitHalfW) },
        { t: zToT(1.00 * S), profile: makeFuselageCockpitSection(0.58 * S, L.beltlineY, cockpitFloorY, L.bellyY, L.cockpitHalfW) },
        { t: zToT(L.cockpitFrontZ - 0.02 * S), profile: makeFuselageCockpitSection(0.51 * S, L.beltlineY, cockpitFloorY, L.bellyY + 0.02 * S, 0.36 * S) },
        { t: zToT(L.cockpitFrontZ + 0.08 * S), profile: makeFuselageCockpitSection(0.49 * S, L.beltlineY - 0.02 * S, null, L.bellyY + 0.03 * S, 0.34 * S, { closed: true, crownY: L.beltlineY }) },
        { t: zToT(2.22 * S), profile: makeFuselageCockpitSection(0.30 * S, 1.10 * S, null, 0.79 * S, 0.18 * S, { closed: true, crownY: 1.14 * S }) },
        { t: 1.0, profile: makeFuselageCockpitSection(0.14 * S, 1.01 * S, null, 0.87 * S, 0.08 * S, { closed: true, crownY: 1.04 * S }) }
    ];
    const fuseGeo = makeLoftSurface([[0, 0, zMin], [0, 0, 0], [0, 0, zMax]], fuseStations, {
        tubularSeg: 30, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('bomber_fuselage', fuseGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    // Nose Radome & Asymmetric Starboard Pitot + FLIR Targeting Pod
    const radomeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.02 * S], [0.15 * S, 0.14 * S], [0.10 * S, 0.30 * S], [0.03 * S, 0.42 * S], [0, 0.45 * S]
    ], 14);
    radomeGeo.rotateX(Math.PI * 0.5);
    const radomeMesh = markNamedPart(makeMesh('nose_radome', radomeGeo, matTrim));
    radomeMesh.position.set(0, 0.94 * S, L.fuselageHalfL - 0.04 * S);
    fuselagePivot.add(radomeMesh);
    radomeGeo.dispose();

    makeStrutBetween('nose_pitot_probe', [-0.14 * S, 0.96 * S, L.fuselageHalfL - 0.02 * S], [-0.14 * S, 0.96 * S, L.fuselageHalfL + 0.52 * S], [0.014 * S, 0.006 * S], matChrome, { parent: fuselagePivot });

    const flirPod = makeMesh('starboard_flir_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matTrim);
    flirPod.position.set(-0.44 * S, L.bellyY + 0.08 * S, 1.48 * S);
    const flirLens = makeMesh('starboard_flir_lens', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlass, false);
    flirLens.position.set(-0.44 * S, L.bellyY + 0.08 * S, 1.71 * S);
    makeStrutBetween('flir_pylon', [-0.36 * S, L.bellyY + 0.14 * S, 1.44 * S], [-0.44 * S, L.bellyY + 0.12 * S, 1.44 * S], 0.032 * S, matDarkMetal, { parent: fuselagePivot });
    fuselagePivot.add(flirPod, flirLens);

    // Dorsal Spine Fairing (upward d_trim: scaleX = +Y height, scaleY = +X half-width)
    const spineGeo = makeLoftSurface([[0, L.beltlineY - 0.02 * S, 0.30 * S], [0, L.beltlineY - 0.01 * S, -0.85 * S], [0, 1.15 * S, -2.08 * S]], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.32 * S },
        { t: 0.45, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.34 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.11 * S, scaleY: 0.16 * S }
    ], { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    fuselagePivot.add(markNamedPart(makeMesh('dorsal_spine', spineGeo, matTrim)));
    spineGeo.dispose();

    // 2. Single-Seat Bomber Cockpit, Framed Canopy & Hydraulic Actuator
    const cockpit = buildAircraftCockpit('bomber_cockpit', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: glowHex
    }, { trim: matTrim, seat: matSeat, dark: matDarkMetal, accent: matAccent, glass: matGlass });

    const canopy = buildVehicleCanopy('bomber_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ, cockpitRearZ: L.cockpitRearZ,
        cockpitW: L.cockpitW, driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matDarkMetal, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator',
        fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.22 * S],
        canopy.canopyHost,
        canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S],
        { cylinder: matDarkMetal, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    // 3. Elevated Dorsal Defensive Turret
    const turret = buildElevatedTurret(fuselagePivot, {
        scale: S, baseY: L.beltlineY + 0.14 * S, turretZ: L.turretZ,
        driverSeatTopY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        cockpitRoofY: L.beltlineY + canopy.canopyH,
        driverSeatZ: (L.cockpitFrontZ + L.cockpitRearZ) * 0.5,
        barrelOffsetZ: 0.12 * S, recoilStroke: 0.12 * S
    }, { frame: matDarkMetal, trim: matTrim, armor: matBody });

    const recW = Math.min(0.24 * S, turret.cradleInnerHalfW * 1.82);
    const turretRec = makeMesh('dorsal_turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(recW, 0.16 * S, 0.34 * S, 0.025 * S, 2, 2.4)), matBody);
    turretRec.position.set(0, 0, -0.02 * S);
    turret.recoilPivot.add(turretRec);
    for (const bSgn of [-1, 1]) {
        const bTag = bSgn > 0 ? 'l' : 'r';
        makeStrutBetween(`turret_barrel_${bTag}`, [bSgn * recW * 0.28, 0.01 * S, 0.10 * S], [bSgn * recW * 0.28, 0.01 * S, 0.62 * S], [0.022 * S, 0.016 * S], matDarkMetal, { parent: turret.recoilPivot });
        const muzzleRing = makeMesh(`turret_flash_hider_${bTag}`, makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.07 * S], [0, 0.07 * S]], 8), matChrome);
        muzzleRing.rotation.x = Math.PI * 0.5;
        muzzleRing.position.set(bSgn * recW * 0.28, 0.01 * S, 0.60 * S);
        turret.recoilPivot.add(muzzleRing);
    }

    // 4. Swept Bomber Wings, Winglets, Nav Lights, Roundels & Articulated Ailerons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPts = [
            [sgn * 0.48 * S, L.wingRootY, 0.34 * S],
            [sgn * (L.halfSpan * 0.56), L.wingRootY + 0.07 * S, 0.08 * S],
            [sgn * L.halfSpan, L.wingTipY, -0.34 * S]
        ];
        const wingGeo = makeLoftSurface(wingPts, [
            { t: 0.0, profile: 'airfoil', thickness: 0.20 * S, chord: 1.56 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.15 * S, chord: 1.18 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.09 * S, chord: 0.68 * S }
        ], { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side });
        const wingMesh = markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody));
        fuselagePivot.add(wingMesh);
        wingGeo.dispose();

        // Wingtip Vertical Winglet + Nav Light
        const wingletGeo = makeLoftSurface([
            [sgn * (L.halfSpan - 0.04 * S), L.wingTipY - 0.02 * S, -0.32 * S],
            [sgn * (L.halfSpan + 0.08 * S), L.wingTipY + 0.42 * S, -0.52 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.62 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.04 * S, chord: 0.30 * S }
        ], { tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`winglet_${side}`, wingletGeo, matAccent));
        wingletGeo.dispose();

        const navBulb = makeMesh(`wingtip_nav_${side}`, new THREE.SphereGeometry(0.048 * S, 8, 6), side === 'l' ? matNavRed : matNavGreen, false);
        navBulb.position.set(sgn * (L.halfSpan + 0.02 * S), L.wingTipY + 0.02 * S, -0.14 * S);
        fuselagePivot.add(navBulb);

        // Wing Roundel Decal (centered cleanly inside mid-outer wing chord)
        const rSize = clamp(L.halfSpan * 0.22, 0.52 * S, 0.78 * S, 0.64 * S);
        mountSurfaceDecal(`wing_roundel_${side}`, wingMesh, roundelMat, [rSize, rSize], {
            face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: 'auto',
            offsetUV: [sgn * 0.28 * S, 0.08 * S], parent: fuselagePivot
        });

        // Articulated Aileron + Hinge Knuckles
        const ailX = sgn * (L.halfSpan * 0.68);
        const ailY = L.wingRootY + 0.08 * S;
        const ailZ = -0.56 * S;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'control_surface', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const ailBlade = makeMesh(`aileron_blade_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.halfSpan * 0.34, 0.055 * S, 0.24 * S, 0.012 * S, 1, 2.4)), matTrim);
        ailBlade.position.set(0, 0, -0.11 * S);
        ailBlade.rotation.y = sgn * -0.16;
        ailPivot.add(ailBlade);
        for (const hOff of [-0.28 * S, 0.28 * S]) {
            makeStrutBetween(`aileron_hinge_${side}_${hOff > 0 ? 'a' : 'b'}`, [ailX + hOff, ailY, ailZ + 0.14 * S], [ailX + hOff, ailY, ailZ - 0.04 * S], 0.02 * S, matDarkMetal, { parent: fuselagePivot });
        }
    }

    // 5. Twin Underwing Turbofan Nacelles, Spinning Fan Blades & Afterburner Cores
    const nacelleGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.02 * S], [0.22 * S, 0.18 * S], [L.rNacelle, 0.52 * S],
        [L.rNacelle, 1.24 * S], [0.21 * S, 1.56 * S], [0.16 * S, 1.62 * S], [0, 1.56 * S]
    ], 16);
    nacelleGeo.rotateX(Math.PI * 0.5);
    const fanBladeGeo = makeRoundedBox(0.036 * S, 0.17 * S, 0.016 * S, 0.005 * S, 1, 2.4);

    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = side === 'l' ? 1 : -1;
        const nx = sgn * L.nacelleX;
        const nacelleMesh = markNamedPart(makeMesh(`engine_nacelle_${side}`, nacelleGeo, matTrim));
        nacelleMesh.position.set(nx, L.nacelleY, L.nacelleZ - 0.72 * S);
        fuselagePivot.add(nacelleMesh);

        const intakeRing = makeMesh(`engine_intake_lip_${side}`, new THREE.TorusGeometry(0.20 * S, 0.032 * S, 8, 16), matChrome);
        intakeRing.position.set(nx, L.nacelleY, L.nacelleZ + 0.84 * S);
        const nozzleRing = makeMesh(`engine_nozzle_ring_${side}`, new THREE.TorusGeometry(0.17 * S, 0.028 * S, 8, 16), matDarkMetal);
        nozzleRing.position.set(nx, L.nacelleY, L.nacelleZ - 0.72 * S);
        const burnerGlow = makeMesh(`engine_afterburner_${side}`, new THREE.CylinderGeometry(0.13 * S, 0.11 * S, 0.08 * S, 12), matGlow, false);
        burnerGlow.rotation.x = Math.PI * 0.5;
        burnerGlow.position.set(nx, L.nacelleY, L.nacelleZ - 0.73 * S);
        fuselagePivot.add(intakeRing, nozzleRing, burnerGlow);

        const pylon = makeMesh(`engine_pylon_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.88 * S, 0.02 * S, 2, 2.5)), matBody);
        pylon.position.set(nx, L.nacelleY + 0.16 * S, L.nacelleZ + 0.08 * S);
        fuselagePivot.add(pylon);

        const fanPivot = markNamedPart(mountPivotAtLocal(`engine_fan_${side}_pivot`, fuselagePivot, [nx, L.nacelleY, L.nacelleZ + 0.76 * S], {
            role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        const spinner = makeMesh(`fan_spinner_${side}`, new THREE.ConeGeometry(0.065 * S, 0.14 * S, 10), matChrome);
        spinner.rotation.x = Math.PI * 0.5;
        spinner.position.set(0, 0, 0.04 * S);
        fanPivot.add(spinner);
        for (let b = 0; b < 6; b++) {
            const ang = (b * Math.PI * 2) / 6;
            const blade = makeMesh(`fan_blade_${side}_${b}`, fanBladeGeo, matDarkMetal);
            blade.position.set(Math.cos(ang) * 0.095 * S, Math.sin(ang) * 0.095 * S, 0);
            blade.rotation.set(0.35, 0, ang - Math.PI * 0.5);
            fanPivot.add(blade);
        }

        addSocket(`thruster_fx_${idx + 1}`, fuselagePivot, [nx, L.nacelleY, L.nacelleZ - 0.78 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    nacelleGeo.dispose();
    fanBladeGeo.dispose();

    // 6. Empennage: Horizontal Stabilizers, Swept Vertical Fin, Rudder & Tail Code
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stabGeo = makeLoftSurface([
            [sgn * 0.22 * S, 1.06 * S, L.tailZ + 0.12 * S],
            [sgn * 1.48 * S, 1.12 * S, L.tailZ - 0.34 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.88 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.06 * S, chord: 0.44 * S }
        ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side });
        fuselagePivot.add(markNamedPart(makeMesh(`horiz_stab_${side}`, stabGeo, matBody)));
        stabGeo.dispose();
    }

    const finGeo = makeLoftSurface([
        [0, L.finBaseY - 0.04 * S, L.tailZ + 0.20 * S],
        [0, L.finBaseY + 0.58 * S, L.tailZ - 0.08 * S],
        [0, L.finTopY, L.tailZ - 0.42 * S]
    ], [
        { t: 0.0, profile: 'airfoil', thickness: 0.14 * S, chord: 1.18 * S },
        { t: 0.5, profile: 'airfoil', thickness: 0.11 * S, chord: 0.88 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.07 * S, chord: 0.54 * S }
    ], { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const vFinMesh = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matBody));
    fuselagePivot.add(vFinMesh);
    finGeo.dispose();

    const tailBeacon = makeMesh('tail_strobe_beacon', new THREE.SphereGeometry(0.052 * S, 8, 6), matNavRed, false);
    tailBeacon.position.set(0, L.finTopY + 0.03 * S, L.tailZ - 0.44 * S);
    fuselagePivot.add(tailBeacon);

    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`tail_code_${face === '+x' ? 'l' : 'r'}`, vFinMesh, tailCodeMat, [0.46 * S, 0.24 * S], {
            face, surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0, 0.04 * S], parent: fuselagePivot
        });
    }

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.finBaseY + 0.54 * S, L.tailZ - 0.44 * S], {
        role: 'control_surface', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_sweep_offset', { rot: [-0.34, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 1.08 * S, 0.26 * S, 0.016 * S, 1, 2.4)), matAccent);
    rudderBlade.position.set(0, 0, -0.11 * S);
    rudderOffset.add(rudderBlade);

    // 7. Ventral Bomb Bay, Articulated Doors & Internal Ordnance Rack
    const bayRecess = makeMesh('ventral_bomb_bay_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.14 * S, 1.28 * S, 0.02 * S, 2, 2.5)), matDarkMetal);
    bayRecess.position.set(0, L.bellyY + 0.04 * S, -0.12 * S);
    fuselagePivot.add(bayRecess);

    const bombGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0.04 * S], [0.095 * S, 0.20 * S], [0.095 * S, 0.56 * S], [0.068 * S, 0.72 * S], [0, 0.75 * S]
    ], 12);
    bombGeo.rotateX(Math.PI * 0.5);

    const buildBombUnit = (namePrefix, host, pos, scaleMul = 1.0) => {
        const g = makeGroup(namePrefix);
        g.position.set(pos[0], pos[1], pos[2]);
        const body = makeMesh(`${namePrefix}_body`, bombGeo, matOrdnance);
        body.scale.set(scaleMul, scaleMul, scaleMul);
        body.position.set(0, 0, -0.36 * S * scaleMul);
        const fuze = makeMesh(`${namePrefix}_fuze`, new THREE.CylinderGeometry(0.028 * S * scaleMul, 0.042 * S * scaleMul, 0.06 * S * scaleMul, 8), matBrass);
        fuze.rotation.x = Math.PI * 0.5;
        fuze.position.set(0, 0, 0.38 * S * scaleMul);
        const tailBox = makeMesh(`${namePrefix}_fins`, makeRoundedBox(0.18 * S * scaleMul, 0.18 * S * scaleMul, 0.14 * S * scaleMul, 0.01 * S, 1, 2.4), matAccent);
        tailBox.position.set(0, 0, -0.34 * S * scaleMul);
        g.add(body, fuze, tailBox);
        host.add(g);
    };

    for (const bx of [-0.15 * S, 0.15 * S]) {
        for (const bz of [-0.42 * S, 0.18 * S]) {
            buildBombUnit(`bay_bomb_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'r'}`, fuselagePivot, [bx, L.bellyY - 0.04 * S, bz], 0.72);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bayPivot = markNamedPart(mountPivotAtLocal(`bomb_bay_${side}_pivot`, fuselagePivot, [sgn * 0.34 * S, L.bellyY - 0.02 * S, -0.12 * S], {
            role: 'bay_door', axes: ['z'], limitsDeg: side === 'l' ? { z: [-75, 0] } : { z: [0, 75] }, defaultOpenRatio: openAmount
        }));
        const doorOffset = makeOffsetGroup(bayPivot, `bomb_bay_${side}_offset`, { rot: [0, 0, sgn * -openAmount * 1.18] });
        const doorLeaf = makeMesh(`bomb_bay_door_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.045 * S, 1.24 * S, 0.01 * S, 1, 2.4)), matTrim);
        doorLeaf.position.set(-sgn * 0.16 * S, -0.02 * S, 0);
        doorOffset.add(doorLeaf);
    }

    // 8. Underwing Ordnance Loadout (Structure Knob)
    if (ordnanceLoadout === 'heavy_bombs') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (const [pIdx, frac] of [0.62, 0.80].entries()) {
                const px = sgn * (L.halfSpan * frac);
                const py = L.wingRootY + (L.wingTipY - L.wingRootY) * frac - 0.08 * S;
                const pz = 0.24 * S - frac * 0.42 * S;
                const pylon = makeMesh(`bomb_pylon_${side}_${pIdx}`, makeRoundedBox(0.08 * S, 0.18 * S, 0.46 * S, 0.014 * S, 1, 2.4), matDarkMetal);
                pylon.position.set(px, py, pz);
                fuselagePivot.add(pylon);
                buildBombUnit(`wing_bomb_${side}_${pIdx}`, fuselagePivot, [px, py - 0.16 * S, pz], 0.96);
            }
        }
    } else if (ordnanceLoadout === 'cruise_missiles') {
        const missileGeo = makeLatheProfile([
            [0, 0], [0.075 * S, 0.04 * S], [0.088 * S, 0.24 * S], [0.088 * S, 1.26 * S], [0.048 * S, 1.48 * S], [0, 1.54 * S]
        ], 12);
        missileGeo.rotateX(Math.PI * 0.5);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const px = sgn * (L.halfSpan * 0.66);
            const py = L.wingRootY + (L.wingTipY - L.wingRootY) * 0.66 - 0.08 * S;
            const pz = -0.04 * S;
            const pylon = makeMesh(`missile_pylon_${side}`, makeRoundedBox(0.09 * S, 0.20 * S, 0.62 * S, 0.016 * S, 1, 2.4), matDarkMetal);
            pylon.position.set(px, py, pz);
            const mBody = makeMesh(`cruise_missile_${side}`, missileGeo, matOrdnance);
            mBody.position.set(px, py - 0.16 * S, pz - 0.72 * S);
            const mWings = makeMesh(`cruise_missile_wings_${side}`, makeRoundedBox(0.46 * S, 0.025 * S, 0.24 * S, 0.006 * S, 1, 2.4), matAccent);
            mWings.position.set(px, py - 0.16 * S, pz - 0.02 * S);
            const seeker = makeMesh(`cruise_missile_seeker_${side}`, new THREE.SphereGeometry(0.044 * S, 8, 6), matGlow, false);
            seeker.position.set(px, py - 0.16 * S, pz + 0.80 * S);
            fuselagePivot.add(pylon, mBody, mWings, seeker);
        }
        missileGeo.dispose();
    } else {
        // clean_recon: ventral SAR radar pod + dorsal twin blade antennas
        const reconPod = makeMesh('ventral_recon_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 1.05 * S, 0.04 * S, 2, 2.5)), matTrim);
        reconPod.position.set(0.22 * S, L.bellyY - 0.12 * S, -0.08 * S);
        const reconBand = makeMesh('recon_sensor_window', makeRoundedBox(0.29 * S, 0.06 * S, 0.36 * S, 0.01 * S, 1, 2.4), matGlow, false);
        reconBand.position.set(0.22 * S, L.bellyY - 0.12 * S, 0.22 * S);
        fuselagePivot.add(reconPod, reconBand);
    }
    bombGeo.dispose();

    // 9. Retractable Tricycle Landing Gear (Fork Yoke + Axle -> Zero Tire Slicing, Exact y = 0)
    const buildGearAssembly = (tag, hostPos, rW, tW, isNose) => {
        const drop = hostPos[1] - rW;
        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${tag}_pivot`, fuselagePivot, hostPos, {
            role: 'landing_gear', axes: ['x'], limitsDeg: { x: [0, 92] }
        }));
        const yokeTopY = -(drop - rW - 0.12 * S);
        makeStrutBetween(`gear_oleo_${tag}`, [0, 0.06 * S, 0], [0, yokeTopY, 0], [0.036 * S, 0.028 * S], matChrome, { parent: gPivot });
        makeStrutBetween(`gear_brace_${tag}`, [0, 0.02 * S, isNose ? -0.18 * S : 0.18 * S], [0, yokeTopY + 0.08 * S, 0], 0.02 * S, matDarkMetal, { parent: gPivot });

        const yokeHalfW = tW * 0.5 + 0.035 * S;
        for (const ySgn of [-1, 1]) {
            makeStrutBetween(`gear_yoke_${tag}_${ySgn > 0 ? 'l' : 'r'}`, [0, yokeTopY, 0], [ySgn * yokeHalfW, -drop, 0], 0.02 * S, matDarkMetal, { parent: gPivot });
        }
        makeStrutBetween(`gear_axle_${tag}`, [-yokeHalfW, -drop, 0], [yokeHalfW, -drop, 0], 0.022 * S, matChrome, { parent: gPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, gPivot, [0, -drop, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${tag}`, wPivot, {
            scale: S, wheelR: rW, tireW: tW, side: tag === 'r' ? 'r' : 'l', spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matAccent });
    };

    buildGearAssembly('front', [0, L.bellyY + 0.06 * S, L.noseGearZ], L.rNoseWheel, L.noseTireW, true);
    buildGearAssembly('l', [L.mainGearX, L.nacelleY - 0.04 * S, L.mainGearZ], L.rWheel, L.tireW, false);
    buildGearAssembly('r', [-L.mainGearX, L.nacelleY - 0.04 * S, L.mainGearZ], L.rWheel, L.tireW, false);

    // 10. Sockets & Analytical Colliders (OBB Wings + Fuselage)
    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.01 * S, 0.66 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('ordnance_bay', fuselagePivot, [0, L.bellyY - 0.10 * S, -0.12 * S], [0, 0, 0], { accepts: ['projectile'] });

    addAutoCollider(fuselageMesh, { name: 'col_bomber_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_wing_l', type: 'box', parentNode: fuselagePivot,
        center: [L.halfSpan * 0.56, L.wingRootY + 0.07 * S, 0.02 * S],
        halfExtents: [L.halfSpan * 0.48, 0.14 * S, 0.62 * S],
        rot: [0, -0.18, 0.04], layer: 'vehicle'
    });
    addCollider({
        name: 'col_wing_r', type: 'box', parentNode: fuselagePivot,
        center: [-L.halfSpan * 0.56, L.wingRootY + 0.07 * S, 0.02 * S],
        halfExtents: [L.halfSpan * 0.48, 0.14 * S, 0.62 * S],
        rot: [0, 0.18, -0.04], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.wingSpanL.toFixed(4)),
            wheelRadius: Number(L.rWheel.toFixed(4))
        }
    });
}