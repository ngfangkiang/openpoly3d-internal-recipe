// Asset: retro_flying_saucer | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Features: Spinning radial-AO rim, crystal cockpit dome, ventral core, tripod gear, asymmetric radar array

export const meta = {
    id: 'retro_flying_saucer',
    name: 'Retro Flying Saucer',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hover_craft', 'rotary_machinery', 'tractor_beam'],
    sceneTags: ['ufo', 'saucer', 'spacecraft', 'scifi', 'space', 'hover'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chrome_classic', options: ['chrome_classic', 'area51_stealth', 'martian_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        saucerRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.25, step: 0.15 },
        landingGear: { type: 'boolean', group: 'structure', default: true },
        hasSensorArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Chrome UFO', values: { colorway: 'chrome_classic', accentColor: '', saucerRadius: 1.85, landingGear: true, hasSensorArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout Disc', values: { colorway: 'martian_emerald', accentColor: '', saucerRadius: 1.55, landingGear: false, hasSensorArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mothership', values: { colorway: 'chrome_classic', accentColor: '#FF9E2C', saucerRadius: 2.25, landingGear: true, hasSensorArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Abduction Mode', values: { colorway: 'area51_stealth', accentColor: '#00E5FF', saucerRadius: 1.85, landingGear: false, hasSensorArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Recon Craft', values: { colorway: 'area51_stealth', accentColor: '#39FF88', saucerRadius: 2.0, landingGear: true, hasSensorArray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alien_scout_pilot', 'orbital_landing_pad', 'plasma_tractor_beacon', 'exoplanet_comm_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chrome_classic', 'area51_stealth', 'martian_emerald'], 'chrome_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const saucerRadius = clamp(options.saucerRadius, 1.55, 2.25, 1.85);
    const landingGear = options.landingGear !== undefined ? Boolean(options.landingGear) : true;
    const hasSensorArray = options.hasSensorArray !== undefined ? Boolean(options.hasSensorArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, saucerRadius, landingGear, hasSensorArray, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        chrome_classic: { hull: '#B8C4D0', trim: '#363E4A', ring: '#DCE4EC', accent: '#D4A24C', seat: '#C93B4B', glow: '#00E5FF' },
        area51_stealth: { hull: '#3A424E', trim: '#20252E', ring: '#5C6676', accent: '#7A8696', seat: '#465060', glow: '#39FF88' },
        martian_emerald: { hull: '#3B7A62', trim: '#223632', ring: '#B8C8BE', accent: '#E0A84C', seat: '#8C3B4A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.chrome_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rSaucerVal = saucerRadius * S;
    const hullBaseYVal = landingGear ? 0.56 * S : 0.14 * S;
    const L = strictLayout({
        S,
        rSaucer: rSaucerVal,
        hullBaseY: hullBaseYVal,
        hullMidY: hullBaseYVal + 0.36 * S,
        hullTopY: hullBaseYVal + 0.74 * S,
        rDome: rSaucerVal * 0.45,
        domeH: 0.68 * S,
        rSpinInner: rSaucerVal * 0.85,
        rSpinOuter: rSaucerVal * 1.02,
        landingGear,
        hasSensorArray
    });

    const matHull = makeMat('mat_ufo_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_ufo_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.74, microKind: 'carbon_weave'
    });
    const matRing = makeMat('mat_ufo_ring', 'metal_hardware', {
        color: pal.ring, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRingTrim = makeMat('mat_ufo_ring_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.38, hdrMetalness: 0.68, aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_ufo_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_ufo_rubber', 'secondary_trim', {
        color: '#23272F', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSeat = makeMat('mat_ufo_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_ufo_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matRingGlow = makeMat('mat_ufo_ring_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCoreGlow = makeMat('mat_ufo_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_ufo_nav_red', 'emissive_core', {
        color: '#FF3B6B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chrome_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ufo_hull) matByName.mat_ufo_hull.color.set(p.hull);
        if (matByName.mat_ufo_trim) matByName.mat_ufo_trim.color.set(p.trim);
        if (matByName.mat_ufo_ring) matByName.mat_ufo_ring.color.set(p.ring);
        if (matByName.mat_ufo_ring_trim) matByName.mat_ufo_ring_trim.color.set(p.trim);
        if (matByName.mat_ufo_accent) matByName.mat_ufo_accent.color.set(p.accent);
        if (matByName.mat_ufo_seat) matByName.mat_ufo_seat.color.set(p.seat);
        if (matByName.mat_ufo_ring_glow) {
            matByName.mat_ufo_ring_glow.color.set(g);
            setDayEmissive(matByName.mat_ufo_ring_glow, g, 0.35);
            setNightEmissive(matByName.mat_ufo_ring_glow, g, 1.55);
        }
        if (matByName.mat_ufo_core_glow) {
            matByName.mat_ufo_core_glow.color.set(g);
            setDayEmissive(matByName.mat_ufo_core_glow, g, 0.42);
            setNightEmissive(matByName.mat_ufo_core_glow, g, 1.65);
        }
    });

    // 1. Primary Hover Root Pivot
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'hover_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.65 }
    }));

    // 2. Primary Saucer Hull (Watertight Stepped Lathe)
    const hullSegs = lodSeg(32, 20);
    const lowerHullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hullBaseY + 0.06 * S],
        [L.rSaucer * 0.24, L.hullBaseY + 0.06 * S],
        [L.rSaucer * 0.30, L.hullBaseY],
        [L.rSaucer * 0.46, L.hullBaseY + 0.02 * S],
        [L.rSaucer * 0.70, L.hullBaseY + 0.14 * S],
        [L.rSaucer * 0.90, L.hullMidY - 0.075 * S],
        [L.rSaucer * 0.84, L.hullMidY - 0.055 * S],
        [L.rSaucer * 0.84, L.hullMidY + 0.055 * S],
        [0, L.hullMidY + 0.055 * S]
    ], hullSegs));
    const lowerHull = markNamedPart(makeMesh('saucer_lower_hull', lowerHullGeo, matTrim));
    lowerHullGeo.dispose();

    const upperHullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hullMidY + 0.045 * S],
        [L.rSaucer * 0.85, L.hullMidY + 0.045 * S],
        [L.rSaucer * 0.92, L.hullMidY + 0.075 * S],
        [L.rSaucer * 0.86, L.hullMidY + 0.14 * S],
        [L.rSaucer * 0.66, L.hullTopY - 0.09 * S],
        [L.rSaucer * 0.52, L.hullTopY - 0.02 * S],
        [L.rSaucer * 0.46, L.hullTopY],
        [0, L.hullTopY]
    ], hullSegs));
    const upperHull = markNamedPart(makeMesh('saucer_upper_hull', upperHullGeo, matHull));
    upperHullGeo.dispose();
    floatPivot.add(lowerHull, upperHull);

    // 3. Dome Collar Flange & 12 Perimeter Rivets
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hullTopY - 0.03 * S],
        [L.rDome + 0.12 * S, L.hullTopY - 0.03 * S],
        [L.rDome + 0.14 * S, L.hullTopY + 0.015 * S],
        [L.rDome + 0.07 * S, L.hullTopY + 0.075 * S],
        [L.rDome - 0.02 * S, L.hullTopY + 0.075 * S],
        [L.rDome - 0.02 * S, L.hullTopY + 0.01 * S],
        [0, L.hullTopY + 0.01 * S]
    ], lodSeg(28, 18)));
    const domeCollar = markNamedPart(makeMesh('saucer_dome_collar', collarGeo, matTrim));
    collarGeo.dispose();
    floatPivot.add(domeCollar);

    const rivetGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.030 * S, 0.016 * S], [0.018 * S, 0.026 * S], [0, 0.028 * S]
    ], 8);
    const rRivetRing = L.rDome + 0.088 * S;
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const riv = makeMesh(`dome_collar_rivet_${i + 1}`, rivetGeo, matAccent);
        riv.position.set(Math.sin(ang) * rRivetRing, L.hullTopY + 0.038 * S, Math.cos(ang) * rRivetRing);
        floatPivot.add(riv);
    }
    rivetGeo.dispose();

    // 4. Cockpit Interior (Pilot Seat, Console, Joysticks, 512px Radar Display)
    const floorGeo = makeLatheProfile([
        [0, L.hullTopY - 0.01 * S], [L.rDome - 0.03 * S, L.hullTopY - 0.01 * S],
        [L.rDome - 0.03 * S, L.hullTopY + 0.035 * S], [0, L.hullTopY + 0.035 * S]
    ], 18);
    floatPivot.add(makeMesh('cockpit_floor_deck', floorGeo, matRubber));
    floorGeo.dispose();

    const seatBase = makeMesh('pilot_seat_cushion', makeRoundedBox(0.36 * S, 0.10 * S, 0.34 * S, 0.025 * S, 2, 2.4), matSeat);
    seatBase.position.set(0, L.hullTopY + 0.075 * S, -0.10 * S);
    const seatBack = makeMesh('pilot_seat_backrest', makeRoundedBox(0.34 * S, 0.34 * S, 0.09 * S, 0.024 * S, 2, 2.4), matSeat);
    seatBack.position.set(0, L.hullTopY + 0.24 * S, -0.24 * S);
    seatBack.rotation.x = -0.18;
    const seatHeadrest = makeMesh('pilot_seat_headrest', makeRoundedBox(0.22 * S, 0.13 * S, 0.08 * S, 0.022 * S, 2, 2.4), matTrim);
    seatHeadrest.position.set(0, L.hullTopY + 0.43 * S, -0.27 * S);
    seatHeadrest.rotation.x = -0.12;
    floatPivot.add(seatBase, seatBack, seatHeadrest);

    const consoleBody = makeMesh('cockpit_console_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.22 * S, 0.20 * S, 0.026 * S, 2, 2.5)), matTrim);
    consoleBody.position.set(0, L.hullTopY + 0.13 * S, 0.34 * S);
    consoleBody.rotation.x = -0.32;
    floatPivot.add(consoleBody);

    const matHudDecal = makeCanvasDecal('mat_ufo_cockpit_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D141C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.34, h * 0.52, h * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.52);
        ctx2d.lineTo(w * 0.34 + h * 0.24, h * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('NAV OK', w * 0.58, h * 0.42, w * 0.36);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('ALT 420M', w * 0.58, h * 0.68, w * 0.36);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('cockpit_radar_screen', consoleBody, matHudDecal, [0.42 * S, 0.15 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: floatPivot
    });

    const stickGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.016 * S, 0.04 * S], [0.014 * S, 0.14 * S], [0.024 * S, 0.17 * S], [0, 0.18 * S]
    ], 8);
    for (const sgn of [-1, 1]) {
        const stick = makeMesh(`cockpit_joystick_${sgn > 0 ? 'l' : 'r'}`, stickGeo, matAccent);
        stick.position.set(sgn * 0.17 * S, L.hullTopY + 0.19 * S, 0.23 * S);
        stick.rotation.x = -0.22;
        floatPivot.add(stick);
    }
    stickGeo.dispose();

    // 5. Crystal Observation Dome, Structural Ribs & Crown Finial
    const domePts = [];
    const domeSteps = 10;
    for (let i = 0; i <= domeSteps; i++) {
        const t = i / domeSteps;
        const phi = t * Math.PI * 0.5;
        const r = Math.cos(phi) * L.rDome;
        const y = L.hullTopY + 0.04 * S + Math.sin(phi) * L.domeH;
        domePts.push([i === domeSteps ? 0 : r, y]);
    }
    const domeGeo = makeLatheProfile(domePts, lodSeg(28, 18));
    const glassDome = markNamedPart(makeMesh('saucer_glass_dome', domeGeo, matGlass, false));
    domeGeo.dispose();
    floatPivot.add(glassDome);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ribPts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const phi = t * Math.PI * 0.48;
            const r = Math.cos(phi) * (L.rDome + 0.014 * S);
            const y = L.hullTopY + 0.03 * S + Math.sin(phi) * (L.domeH + 0.012 * S);
            ribPts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.026 * S, 0.022 * S, 0.018 * S], 10, 8, { profile: 'd_trim' });
        floatPivot.add(makeMesh(`dome_canopy_rib_${i + 1}`, ribGeo, matTrim));
        ribGeo.dispose();
    }

    const crownGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.11 * S, 0.035 * S], [0.055 * S, 0.065 * S], [0.025 * S, 0.14 * S], [0, 0.155 * S]
    ], 12);
    const crownCap = makeMesh('saucer_crown_finial', crownGeo, matAccent);
    crownCap.position.set(0, L.hullTopY + L.domeH + 0.01 * S, 0);
    const crownLight = makeMesh('saucer_crown_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matCoreGlow, false);
    crownLight.position.set(0, L.hullTopY + L.domeH + 0.175 * S, 0);
    crownGeo.dispose();
    floatPivot.add(crownCap, crownLight);

    // 6. Continuous Spinning Equatorial Rim (`ring_outer_pivot`, radial_y AO)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, L.hullMidY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const spinRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rSpinInner, -0.055 * S],
        [L.rSpinOuter - 0.04 * S, -0.068 * S],
        [L.rSpinOuter, -0.022 * S],
        [L.rSpinOuter, 0.022 * S],
        [L.rSpinOuter - 0.04 * S, 0.068 * S],
        [L.rSpinInner, 0.055 * S],
        [L.rSpinInner, -0.055 * S]
    ], hullSegs));
    ringPivot.add(markNamedPart(makeMesh('saucer_spinning_rim', spinRingGeo, matRing)));
    spinRingGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.145 * S, 0.24 * S, 0.016 * S, 2, 2.5));
    const podBezelGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.038 * S], [0.066 * S, 0.052 * S], [0, 0.052 * S]
    ], 10);
    podBezelGeo.rotateX(Math.PI * 0.5);
    const podLensGeo = new THREE.SphereGeometry(0.056 * S, 10, 8);
    podLensGeo.scale(1, 1, 0.55);

    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rFin = L.rSpinOuter - 0.04 * S;
        const fin = makeMesh(`rim_stabilizer_fin_${i + 1}`, finGeo, matRingTrim);
        fin.position.set(Math.sin(ang) * rFin, 0, Math.cos(ang) * rFin);
        fin.rotation.y = ang;
        ringPivot.add(fin);

        const podAng = ang + Math.PI / 8;
        const rPod = L.rSpinOuter - 0.025 * S;
        const bezel = makeMesh(`rim_porthole_bezel_${i + 1}`, podBezelGeo, matRingTrim);
        bezel.position.set(Math.sin(podAng) * rPod, 0, Math.cos(podAng) * rPod);
        bezel.rotation.y = podAng;
        const lens = makeMesh(`rim_porthole_lens_${i + 1}`, podLensGeo, matRingGlow, false);
        lens.position.set(Math.sin(podAng) * (rPod + 0.042 * S), 0, Math.cos(podAng) * (rPod + 0.042 * S));
        lens.rotation.y = podAng;
        ringPivot.add(bezel, lens);
    }
    finGeo.dispose();
    podBezelGeo.dispose();
    podLensGeo.dispose();

    // 7. Ventral Gravity / Tractor-Beam Energy Core (`core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, L.hullBaseY + 0.02 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const irisGeo = makeLatheProfile([
        [L.rSaucer * 0.22, -0.04 * S],
        [L.rSaucer * 0.34, -0.04 * S],
        [L.rSaucer * 0.36, 0.04 * S],
        [L.rSaucer * 0.22, 0.04 * S],
        [L.rSaucer * 0.22, -0.04 * S]
    ], 18);
    corePivot.add(markNamedPart(makeMesh('ventral_core_iris', irisGeo, matRingTrim)));
    irisGeo.dispose();

    const coreLensGeo = makeLatheProfile([
        [0, -0.075 * S], [L.rSaucer * 0.14, -0.062 * S], [L.rSaucer * 0.23, -0.02 * S], [L.rSaucer * 0.23, 0.03 * S], [0, 0.03 * S]
    ], 16);
    corePivot.add(makeMesh('ventral_core_lens', coreLensGeo, matCoreGlow, false));
    coreLensGeo.dispose();

    const prongGeo = makeRoundedBox(0.065 * S, 0.055 * S, 0.16 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const prong = makeMesh(`ventral_emitter_prong_${i + 1}`, prongGeo, matAccent);
        prong.position.set(Math.sin(ang) * L.rSaucer * 0.26, -0.038 * S, Math.cos(ang) * L.rSaucer * 0.26);
        prong.rotation.y = ang;
        corePivot.add(prong);
    }
    prongGeo.dispose();

    // 8. Upper Deck Directional Detailing (Forward Nose Crest, Rear Ion Exhausts, Docking Ports, Vents & Decal)
    const noseCrest = makeMesh('forward_nose_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, 0.42 * S, 0.022 * S, 2, 2.5)), matTrim);
    noseCrest.position.set(0, L.hullTopY - 0.13 * S, L.rSaucer * 0.66);
    noseCrest.rotation.x = 0.24;
    const noseLens = makeMesh('forward_nav_headlight', makeRoundedBox(0.20 * S, 0.052 * S, 0.05 * S, 0.012 * S, 1, 2.6), matCoreGlow, false);
    noseLens.position.set(0, L.hullTopY - 0.175 * S, L.rSaucer * 0.78);
    noseLens.rotation.x = 0.24;
    floatPivot.add(noseCrest, noseLens);

    const matHullBadge = makeCanvasDecal('mat_ufo_hull_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.beginPath();
        ctx2d.roundRect(24, 36, w - 48, h - 72, 28);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('UF-01', w * 0.5, h * 0.52, w - 96);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.10 });
    mountSurfaceDecal('hull_forward_registry', noseCrest, matHullBadge, [0.24 * S, 0.12 * S], {
        face: '+y', surfaceOffset: 0.005 * S, parent: floatPivot
    });

    const exhaustHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.12 * S, 0.34 * S, 0.020 * S, 2, 2.5));
    const exhaustSlitGeo = makeRoundedBox(0.18 * S, 0.048 * S, 0.04 * S, 0.010 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const exh = makeMesh(`rear_ion_exhaust_${tag}`, exhaustHousingGeo, matTrim);
        exh.position.set(sgn * 0.26 * S, L.hullTopY - 0.12 * S, -L.rSaucer * 0.64);
        exh.rotation.x = -0.22;
        const slit = makeMesh(`rear_ion_slit_${tag}`, exhaustSlitGeo, matNavRed, false);
        slit.position.set(sgn * 0.26 * S, L.hullTopY - 0.155 * S, -L.rSaucer * 0.735);
        slit.rotation.x = -0.22;
        floatPivot.add(exh, slit);
    }
    exhaustHousingGeo.dispose();
    exhaustSlitGeo.dispose();

    const ventGeo = makeRecessedPanel(0.30 * S, 0.075 * S, 0.24 * S, 0.028 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' });
    for (const [idx, deg] of [[-52, 1], [52, 2], [180, 3]]) {
        const ang = (deg === 3 ? 180 : idx) * Math.PI / 180;
        const vent = makeMesh(`dorsal_cooling_vent_${deg}`, ventGeo, matTrim);
        vent.position.set(Math.sin(ang) * L.rSaucer * 0.62, L.hullTopY - 0.11 * S, Math.cos(ang) * L.rSaucer * 0.62);
        vent.rotation.y = ang;
        vent.rotation.x = 0.24;
        floatPivot.add(vent);
    }
    ventGeo.dispose();

    const dockFlangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.04 * S], [0.085 * S, 0.04 * S], [0.085 * S, 0.12 * S], [0, 0.12 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`side_docking_port_${sgn > 0 ? 'l' : 'r'}`, dockFlangeGeo, matAccent);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * L.rSaucer * 0.68, L.hullTopY - 0.13 * S, 0);
        floatPivot.add(port);
    }
    dockFlangeGeo.dispose();

    // 9. Hero Asymmetry: Dorsal Comm Radar & Port Telemetry Pod (strictly above spinning rim sweep!)
    if (L.hasSensorArray) {
        const mastX = -L.rSaucer * 0.52;
        const mastZ = -L.rSaucer * 0.32;
        const mastBaseY = L.hullTopY - 0.12 * S;
        const mastTopY = L.hullTopY + 0.34 * S;

        const mastGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.075 * S, 0.08 * S], [0.045 * S, 0.44 * S], [0.055 * S, 0.48 * S], [0, 0.48 * S]
        ], 12);
        const mast = markNamedPart(makeMesh('dorsal_radar_mast', mastGeo, matTrim));
        mast.position.set(mastX, mastBaseY, mastZ);
        mastGeo.dispose();
        floatPivot.add(mast);

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', floatPivot, [mastX, mastTopY, mastZ], {
            role: 'radar_dish', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const dishGeo = makeLatheProfile([
            [0, 0], [0.07 * S, 0.008 * S], [0.16 * S, 0.042 * S], [0.22 * S, 0.095 * S],
            [0.205 * S, 0.105 * S], [0.145 * S, 0.052 * S], [0.05 * S, 0.022 * S], [0, 0.018 * S]
        ], 16);
        dishGeo.rotateX(Math.PI * 0.36);
        const dish = makeMesh('radar_parabolic_dish', dishGeo, matRing);
        dishGeo.dispose();
        const hornGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.014 * S, 0.14 * S], [0.028 * S, 0.16 * S], [0, 0.175 * S]], 8);
        hornGeo.rotateX(Math.PI * 0.36);
        const horn = makeMesh('radar_feed_horn', hornGeo, matAccent);
        hornGeo.dispose();
        const dishBeacon = makeMesh('radar_tip_beacon', new THREE.SphereGeometry(0.028 * S, 8, 6), matNavRed, false);
        dishBeacon.position.set(0, 0.075 * S, 0.165 * S);
        radarPivot.add(dish, horn, dishBeacon);

        const podX = L.rSaucer * 0.54;
        const podZ = -L.rSaucer * 0.26;
        const sensorPod = makeMesh('port_telemetry_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.32 * S, 0.024 * S, 2, 2.5)), matTrim);
        sensorPod.position.set(podX, L.hullTopY - 0.06 * S, podZ);
        sensorPod.rotation.z = -0.18;
        const whipGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.008 * S, 0.34 * S], [0, 0.35 * S]], 6);
        const whip1 = makeMesh('telemetry_whip_1', whipGeo, matAccent);
        whip1.position.set(podX + 0.04 * S, L.hullTopY, podZ - 0.06 * S);
        whip1.rotation.x = -0.16;
        const whip2 = makeMesh('telemetry_whip_2', whipGeo, matAccent);
        whip2.position.set(podX - 0.04 * S, L.hullTopY, podZ + 0.04 * S);
        whip2.rotation.x = -0.10;
        whipGeo.dispose();
        floatPivot.add(sensorPod, whip1, whip2);
    }

    // 10. Tripod Landing Gear (`landingGear === true`)
    if (L.landingGear) {
        const bayGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.13 * S, 0.06 * S], [0.11 * S, 0.12 * S], [0, 0.12 * S]
        ], 10);
        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.19 * S, 0], [0.20 * S, 0.032 * S], [0.15 * S, 0.068 * S], [0.08 * S, 0.085 * S], [0, 0.085 * S]
        ], 14));
        const knuckleGeo = new THREE.SphereGeometry(0.062 * S, 10, 8);

        const legAnglesDeg = [58, 180, 302];
        for (let i = 0; i < legAnglesDeg.length; i++) {
            const ang = legAnglesDeg[i] * Math.PI / 180;
            const sinA = Math.sin(ang);
            const cosA = Math.cos(ang);

            const bayPos = [sinA * L.rSaucer * 0.50, L.hullBaseY + 0.14 * S, cosA * L.rSaucer * 0.50];
            const footPos = [sinA * L.rSaucer * 0.68, 0.065 * S, cosA * L.rSaucer * 0.68];
            const midPos = [
                (bayPos[0] + footPos[0]) * 0.5,
                (bayPos[1] + footPos[1]) * 0.5 + 0.02 * S,
                (bayPos[2] + footPos[2]) * 0.5
            ];
            const innerAnchor = [sinA * L.rSaucer * 0.34, L.hullBaseY + 0.07 * S, cosA * L.rSaucer * 0.34];

            const bay = makeMesh(`landing_bay_${i + 1}`, bayGeo, matAccent);
            bay.position.set(bayPos[0], bayPos[1] - 0.04 * S, bayPos[2]);
            const foot = makeMesh(`landing_foot_pad_${i + 1}`, footGeo, matRubber);
            foot.position.set(footPos[0], 0, footPos[2]);
            const knuckle = makeMesh(`landing_leg_knuckle_${i + 1}`, knuckleGeo, matAccent);
            knuckle.position.set(midPos[0], midPos[1], midPos[2]);
            floatPivot.add(bay, foot, knuckle);

            makeStrutBetween(`landing_main_strut_${i + 1}`, bayPos, footPos, [0.046 * S, 0.036 * S], matHull, {
                embed: 0.035 * S, radialSeg: 10, parent: floatPivot
            });
            makeStrutBetween(`landing_brace_strut_${i + 1}`, innerAnchor, midPos, [0.028 * S, 0.024 * S], matTrim, {
                embed: 0.030 * S, radialSeg: 8, parent: floatPivot
            });
        }
        bayGeo.dispose();
        footGeo.dispose();
        knuckleGeo.dispose();
    }

    // 11. Sockets & Analytical Physics Colliders
    addSocket('driver_seat', floatPivot, [0, L.hullTopY + 0.12 * S, -0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('port_a', floatPivot, [L.rSaucer * 0.78, L.hullTopY - 0.13 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', floatPivot, [-L.rSaucer * 0.78, L.hullTopY - 0.13 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', corePivot, [0, -0.07 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([lowerHull, upperHull], { name: 'col_saucer_hull', type: 'box', parentNode: floatPivot, layer: 'mechanism' });
    addCollider({
        name: 'col_saucer_dome', type: 'sphere', parentNode: floatPivot,
        center: [0, L.hullTopY + L.domeH * 0.42, 0], radius: L.rDome * 0.96, layer: 'mechanism'
    });
    if (L.landingGear) {
        addCollider({
            name: 'col_saucer_gear', type: 'box', parentNode: floatPivot,
            center: [0, L.hullBaseY * 0.5, 0],
            halfExtents: [L.rSaucer * 0.74, L.hullBaseY * 0.5, L.rSaucer * 0.74],
            layer: 'mechanism'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}