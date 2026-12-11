// Asset: allied_amphibious_assault_craft | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tracked Allied Amphibious Assault Craft (AAV/LVT): boat-prow hull, tracks, rear hydraulic ramp, waterjets & autocannon turret.
// Rig: wheeled_vehicle (chassis_pivot -> road wheels, tracks, ramp_pivot + pistons, waterjet_l/r_pivot, elevated turret).

export const meta = {
    id: 'allied_amphibious_assault_craft',
    name: 'Allied Amphibious Assault Craft',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'amphibious_craft', 'openable_ramp', 'turret_aim'],
    sceneTags: ['military', 'amphibious', 'assault_craft', 'tracked', 'apc', 'allied'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'naval_slate', 'desert_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.4, min: 4.0, max: 4.9, step: 0.1 },
        hasTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Olive Assault', values: { colorway: 'olive_drab', accentColor: '', hullLength: 4.4, hasTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Naval Troop Carrier', values: { colorway: 'naval_slate', accentColor: '', hullLength: 4.0, hasTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Beachhead Ramp Open', values: { colorway: 'olive_drab', accentColor: '', hullLength: 4.9, hasTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Landing Ops', values: { colorway: 'naval_slate', accentColor: '#FF9E2C', hullLength: 4.6, hasTurret: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Recon Carrier', values: { colorway: 'desert_sand', accentColor: '#00E5FF', hullLength: 4.3, hasTurret: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['beachhead_czech_hedgehog', 'amphibious_supply_crate', 'allied_maritime_radar_truck', 'coastal_bunker_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, buildTrackAssembly, buildVehicleWheel, buildElevatedTurret,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'naval_slate', 'desert_sand'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.0, 4.9, 4.4);
    const hasTurret = options.hasTurret !== undefined ? Boolean(options.hasTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasTurret, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { hull: '#546447', hullDark: '#3B4733', trim: '#2A2F2B', accent: '#E0642A', tarp: '#7C6C4F', light: '#FFE4A3', code: 'ALLY-04' },
        naval_slate: { hull: '#586776', hullDark: '#3D4854', trim: '#232830', accent: '#E85D2A', tarp: '#5C6268', light: '#00E5FF', code: 'NAVY-12' },
        desert_sand: { hull: '#C4A878', hullDark: '#9A8157', trim: '#35312B', accent: '#D9532F', tarp: '#8D7656', light: '#FF9E2C', code: 'DUNE-07' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const halfL = hullLength * 0.5 * S;
    const rWheel = 0.27 * S;
    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL,
        hullW: 1.88 * S,
        totalW: 2.38 * S,
        casemateW: 1.66 * S,
        hullBotY: 0.34 * S,
        hullDeckY: 1.24 * S,
        casemateTopY: 1.68 * S,
        rWheel,
        rSprocket: 0.29 * S,
        tireW: 0.24 * S,
        trackBeltW: 0.34 * S,
        trackThick: 0.065 * S,
        trackCenterX: 1.04 * S,
        trackCenterY: rWheel + 0.065 * S,
        frontWheelZ: halfL * 0.62,
        midWheelZ: 0.0,
        rearWheelZ: -halfL * 0.60,
        sprocketZ: halfL * 0.78,
        idlerZ: -halfL * 0.76,
        rearFaceZ: -halfL + 0.14 * S,
        bayW: 1.26 * S,
        bayH: 0.92 * S,
        bayDepth: 0.56 * S,
        rampHingeY: 0.44 * S,
        rampHingeZ: -halfL + 0.08 * S,
        rampH: 0.96 * S,
        rampW: 1.32 * S,
        turretZ: 0.28 * S,
        rBarrel: 0.044 * S,
        rNozzle: 0.14 * S,
        rLifeRing: 0.20 * S,
        hasTurret: hasTurret ? 1 : 0
    });

    const matHull = makeMat('mat_craft_hull', 'primary_surface', { color: pal.hull, roughness: 0.62, metalness: 0.14, microKind: 'panel_lines' });
    const matHullDark = makeMat('mat_craft_hull_dark', 'secondary_trim', { color: pal.hullDark, roughness: 0.68, metalness: 0.16, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_craft_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'metal' });
    const matBelt = makeMat('mat_craft_track_belt', 'secondary_trim', { color: '#22262B', roughness: 0.88, metalness: 0.04, microKind: 'rubber' });
    const matPad = makeMat('mat_craft_track_pad', 'metal_hardware', { color: '#3E444D', roughness: 0.52, metalness: 0.44 });
    const matTire = makeMat('mat_craft_wheel_tire', 'secondary_trim', { color: '#1F2328', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_craft_wheel_rim', 'metal_hardware', { color: pal.hullDark, roughness: 0.48, metalness: 0.34, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_craft_wheel_hub', 'metal_hardware', { color: '#58606B', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_craft_steel', 'metal_hardware', { color: '#4B525C', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matChrome = makeMat('mat_craft_chrome', 'metal_hardware', { color: '#CED7E0', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matAccent = makeMat('mat_craft_accent', 'cloth_accent', { color: pal.accent, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold' });
    const matTarp = makeMat('mat_craft_tarp', 'cloth_accent', { color: pal.tarp, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matWhiteStripe = makeMat('mat_craft_white', 'cloth_accent', { color: '#EEF2F5', roughness: 0.70, metalness: 0.02 });
    const matGlass = makeMat('mat_craft_glass', 'glass_clear', { color: '#7AC2DC', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_craft_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.3, nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_craft_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const sideDecalMat = makeCanvasDecal('mat_craft_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.24, cy = h * 0.5, rOuter = h * 0.36, rInner = h * 0.15;
        ctx.strokeStyle = '#F2F4EC';
        ctx.lineWidth = h * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 1.12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2F4EC';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const r = i % 2 === 0 ? rOuter : rInner;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F2F4EC';
        ctx.font = `bold ${Math.round(h * 0.34)}px monospace`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.45, cy, w * 0.50);
    }, { width: 512, height: 192, roughness: 0.65, metalness: 0.05 });

    const deckDecalMat = makeCanvasDecal('mat_craft_deck_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2F4EC';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.72);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.82, h * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#F2F4EC';
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A-04', w * 0.50, h * 0.82, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_craft_hull) matByName.mat_craft_hull.color.set(p.hull);
        if (matByName.mat_craft_hull_dark) matByName.mat_craft_hull_dark.color.set(p.hullDark);
        if (matByName.mat_craft_wheel_rim) matByName.mat_craft_wheel_rim.color.set(p.hullDark);
        if (matByName.mat_craft_trim) matByName.mat_craft_trim.color.set(p.trim);
        if (matByName.mat_craft_accent) matByName.mat_craft_accent.color.set(p.accent);
        if (matByName.mat_craft_tarp) matByName.mat_craft_tarp.color.set(p.tarp);
        if (matByName.mat_craft_light) {
            matByName.mat_craft_light.color.set(lx);
            setDayEmissive(matByName.mat_craft_light, lx, 0.3);
            setNightEmissive(matByName.mat_craft_light, lx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    // 1. Primary Amphibious Boat-Prow Lower Hull (2D side profile extruded along X)
    const hullProfile = [
        [-L.halfL + 0.14 * S, L.hullBotY + 0.06 * S],
        [L.halfL - 0.56 * S, L.hullBotY],
        [L.halfL, L.hullBotY + 0.44 * S],
        [L.halfL - 0.14 * S, L.hullDeckY],
        [-L.halfL + 0.14 * S, L.hullDeckY]
    ];
    const lowerHullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullW, 0.04 * S, {
        axis: 'x', cornerRadius: 0.05 * S, bevelSegments: 2
    }));
    const lowerHull = markNamedPart(makeMesh('craft_lower_hull', lowerHullGeo, matHull));
    chassisPivot.add(lowerHull);
    lowerHullGeo.dispose();

    // 2. Stepped Armored Upper Casemate Superstructure
    const casemateProfile = [
        [-L.halfL + 0.14 * S, L.hullDeckY - 0.04 * S],
        [L.halfL - 0.52 * S, L.hullDeckY - 0.04 * S],
        [L.halfL - 0.96 * S, L.casemateTopY],
        [-L.halfL + 0.24 * S, L.casemateTopY]
    ];
    const casemateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(casemateProfile, L.casemateW, 0.032 * S, {
        axis: 'x', cornerRadius: 0.045 * S, bevelSegments: 2
    }));
    const casemateMesh = markNamedPart(makeMesh('craft_upper_casemate', casemateGeo, matHull));
    chassisPivot.add(casemateMesh);
    casemateGeo.dispose();

    // Mount 512px Allied Star & Hull Code Decals on Left/Right Casemate & Bow Deck
    mountSurfaceDecal('decal_star_l', casemateMesh, sideDecalMat, [1.28 * S, 0.44 * S], {
        face: '+x', surfaceOffset: 0.0045, offsetUV: [0.05 * S, -0.02 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_star_r', casemateMesh, sideDecalMat, [1.28 * S, 0.44 * S], {
        face: '-x', surfaceOffset: 0.0045, offsetUV: [-0.05 * S, -0.02 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_bow_chevron', lowerHull, deckDecalMat, [0.58 * S, 0.58 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -L.halfL * 0.70], conformToSurface: 'auto', parent: chassisPivot
    });

    // 3. Bow Hydro-Planing Wave-Breaker Trim Vane & Tow Shackles
    const bowVane = markNamedPart(makeMesh('bow_wave_vane', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.92, 0.34 * S, 0.055 * S, 0.012 * S, 2, 2.5)), matHullDark));
    bowVane.position.set(0, L.hullDeckY - 0.14 * S, L.halfL + 0.08 * S);
    bowVane.rotation.x = -0.34;
    chassisPivot.add(bowVane);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bow_vane_strut_${tag}`,
            [sgn * 0.56 * S, L.hullDeckY - 0.22 * S, L.halfL - 0.12 * S],
            [sgn * 0.56 * S, L.hullDeckY - 0.16 * S, L.halfL + 0.06 * S],
            0.024 * S, matSteel, { parent: chassisPivot });
        const shackle = makeMesh(`bow_tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.12 * S, 0.14 * S, 0.018 * S, 2, 2.4), matSteel);
        shackle.position.set(sgn * 0.52 * S, L.hullBotY + 0.34 * S, L.halfL - 0.06 * S);
        chassisPivot.add(shackle);
    }

    // 4. Forward Armored Cockpit Vision Ports & Caged Headlights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const visorFrame = makeMesh(`cockpit_visor_frame_${tag}`, makeRecessedPanel(0.42 * S, 0.16 * S, 0.09 * S, 0.024 * S, 0.045 * S, 0.008 * S), matHullDark);
        visorFrame.position.set(sgn * 0.42 * S, L.hullDeckY + 0.20 * S, L.halfL - 0.72 * S);
        visorFrame.rotation.x = -0.72;
        const visorGlass = makeMesh(`cockpit_visor_glass_${tag}`, makeRoundedBox(0.34 * S, 0.10 * S, 0.024 * S, 0.006 * S, 1, 2.6), matGlass, false);
        visorGlass.position.set(sgn * 0.42 * S, L.hullDeckY + 0.20 * S, L.halfL - 0.70 * S);
        visorGlass.rotation.x = -0.72;

        const hlGuard = makeMesh(`headlight_guard_${tag}`, makeRecessedPanel(0.24 * S, 0.16 * S, 0.12 * S, 0.022 * S, 0.065 * S, 0.008 * S), matTrim);
        hlGuard.position.set(sgn * 0.70 * S, L.hullDeckY + 0.06 * S, L.halfL - 0.38 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.09 * S, 0.03 * S, 0.01 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.70 * S, L.hullDeckY + 0.06 * S, L.halfL - 0.35 * S);
        chassisPivot.add(visorFrame, visorGlass, hlGuard, hlLens);
    }

    // 5. Armored Side Sponsons, Skirt Armor, Side Intake Louvers & Track Assemblies
    const sponsonLen = L.length * 0.86;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sponson = markNamedPart(makeMesh(`track_sponson_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.24 * S, sponsonLen, 0.024 * S, 2, 2.5)), matHullDark));
        sponson.position.set(sgn * L.trackCenterX, L.hullDeckY - 0.26 * S, 0.02 * S);
        const skirt = makeMesh(`track_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.44 * S, sponsonLen * 0.94, 0.012 * S, 2, 2.5)), matHull);
        skirt.position.set(sgn * (L.trackCenterX + L.trackBeltW * 0.5 + 0.03 * S), L.trackCenterY + 0.22 * S, 0.02 * S);
        const intake = makeMesh(`side_intake_${side}`, makeRecessedPanel(0.08 * S, 0.24 * S, 0.62 * S, 0.024 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * (L.hullW * 0.5 + 0.02 * S), L.hullDeckY - 0.04 * S, -L.halfL * 0.36);
        chassisPivot.add(sponson, skirt, intake);

        // Caterpillar Track Loop (auto-exports trackPerimeter & trackUvScrollPerMeter)
        const trackGrp = buildTrackAssembly(
            `track_assembly_${side}`, chassisPivot,
            L.sprocketZ, L.idlerZ, L.trackCenterY, L.rWheel,
            L.trackBeltW, L.trackThick, 12, matBelt, matPad
        );
        trackGrp.position.x = sgn * L.trackCenterX;

        // Articulated Road Wheels + Front Drive Sprocket & Rear Idler
        for (const [wTag, zPos] of [['f', L.frontWheelZ], ['m', L.midWheelZ], ['r', L.rearWheelZ]]) {
            const wPivot = mountPivotAtLocal(`wheel_${wTag}${side}_pivot`, chassisPivot, [sgn * L.trackCenterX, L.trackCenterY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`road_wheel_${wTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matSteel });
        }

        const sprocketGeo = makeLatheProfile([[0, -L.tireW * 0.48], [L.rSprocket * 0.85, -L.tireW * 0.48], [L.rSprocket, -L.tireW * 0.34], [L.rSprocket, L.tireW * 0.34], [L.rSprocket * 0.85, L.tireW * 0.48], [0, L.tireW * 0.48]], 12);
        sprocketGeo.rotateZ(Math.PI * 0.5);
        const sprocket = makeMesh(`drive_sprocket_${side}`, sprocketGeo, matSteel);
        sprocket.position.set(sgn * L.trackCenterX, L.trackCenterY + 0.08 * S, L.sprocketZ);
        const idler = makeMesh(`rear_idler_${side}`, sprocketGeo, matRim);
        idler.position.set(sgn * L.trackCenterX, L.trackCenterY + 0.06 * S, L.idlerZ);
        chassisPivot.add(sprocket, idler);
        sprocketGeo.dispose();
    }

    // Transverse Axle Struts Bridging Left & Right Road Wheels
    for (const [aTag, zPos] of [['f', L.frontWheelZ], ['m', L.midWheelZ], ['r', L.rearWheelZ]]) {
        makeStrutBetween(`axle_beam_${aTag}`, [-L.trackCenterX, L.trackCenterY, zPos], [L.trackCenterX, L.trackCenterY, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
    }

    // 6. Recessed Rear Troop Bay Interior & Articulated Hydraulic Boarding Ramp
    const troopBay = markNamedPart(makeMesh('rear_troop_bay', makeRecessedPanel(
        L.bayW, L.bayH, L.bayDepth, 0.065 * S, L.bayDepth - 0.08 * S, 0.012 * S, { upAxis: '-z' }
    ), matTrim));
    troopBay.position.set(0, L.rampHingeY + L.bayH * 0.5, L.rearFaceZ + L.bayDepth * 0.5 - 0.012 * S);
    chassisPivot.add(troopBay);

    for (const sgn of [-1, 1]) {
        const bench = makeMesh(`troop_bench_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.22 * S, 0.07 * S, L.bayDepth * 0.76, 0.012 * S, 1, 2.4), matTarp);
        bench.position.set(sgn * (L.bayW * 0.5 - 0.17 * S), L.rampHingeY + 0.28 * S, L.rearFaceZ + L.bayDepth * 0.48);
        const tlBezel = makeMesh(`taillight_bezel_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.18 * S, 0.11 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.78 * S, L.hullDeckY + 0.14 * S, L.rearFaceZ - 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.065 * S, 0.024 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, L.hullDeckY + 0.14 * S, L.rearFaceZ - 0.032 * S);
        chassisPivot.add(bench, tlBezel, tlLens);
    }
    const bayLamp = makeMesh('troop_bay_lamp', makeRoundedBox(0.32 * S, 0.04 * S, 0.10 * S, 0.01 * S, 1, 2.4), matLight, false);
    bayLamp.position.set(0, L.rampHingeY + L.bayH - 0.09 * S, L.rearFaceZ + L.bayDepth * 0.45);
    chassisPivot.add(bayLamp);

    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', chassisPivot, [0, L.rampHingeY, L.rampHingeZ], {
        role: 'assault_ramp', axes: ['x'], limitsDeg: { x: [-78, 0] }, defaultOpenRatio: openAmount
    }));
    const rampOffset = makeOffsetGroup(rampPivot, 'ramp_offset', { rot: [-openAmount * 1.26, 0, 0] });
    const rampDoor = markNamedPart(makeMesh('rear_assault_ramp', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampH, 0.095 * S, 0.018 * S, 2, 2.5)), matHullDark));
    rampDoor.position.set(0, L.rampH * 0.5, -0.048 * S);
    rampOffset.add(rampDoor);
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`ramp_tread_rib_${i}`, makeRoundedBox(L.rampW * 0.86, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.4), matSteel);
        rib.position.set(0, (0.18 + i * 0.21) * L.rampH, 0.012 * S);
        rampOffset.add(rib);
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.bayW * 0.5 - 0.08 * S);
        buildTelescopingPiston(
            `ramp_piston_${tag}`,
            chassisPivot, [px, L.rampHingeY + L.bayH * 0.74, L.rampHingeZ + 0.44 * S],
            rampOffset, [px, L.rampH * 0.62, 0.02 * S],
            [0.026 * S, 0.016 * S],
            { cylinder: matSteel, rod: matChrome },
            { maxStrokeRatio: 2.6 }
        );
    }

    // 7. Twin Stern Amphibious Waterjet Propulsion Nozzles
    const nozzleGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rNozzle * 0.84, -0.14 * S], [L.rNozzle, 0.02 * S],
        [L.rNozzle * 0.92, 0.16 * S], [0, 0.16 * S]
    ], 12);
    nozzleGeo.rotateX(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const jetPivot = markNamedPart(mountPivotAtLocal(`waterjet_${side}_pivot`, chassisPivot, [sgn * 0.78 * S, L.hullBotY + 0.24 * S, L.rearFaceZ - 0.06 * S], {
            role: 'waterjet_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
        }));
        const jetHousing = makeMesh(`waterjet_nozzle_${side}`, nozzleGeo, matSteel);
        const jetCore = makeMesh(`waterjet_core_${side}`, makeRoundedBox(L.rNozzle * 0.82, L.rNozzle * 0.82, 0.06 * S, 0.018 * S, 1, 2.4), matLight, false);
        jetCore.position.set(0, 0, -0.13 * S);
        jetPivot.add(jetHousing, jetCore);
    }
    nozzleGeo.dispose();

    // 8. Upper Deck Louvers, Exhaust Stack, Hatches & Optional Autocannon Turret
    const deckLouvers = makeMesh('engine_deck_louvers', makeRecessedPanel(0.92 * S, 0.06 * S, 0.64 * S, 0.032 * S, 0.035 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    deckLouvers.position.set(0, L.casemateTopY + 0.015 * S, -L.halfL * 0.44);
    const exhaustBox = makeMesh('deck_exhaust_muffler', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.56 * S, 0.02 * S, 2, 2.4)), matSteel);
    exhaustBox.position.set(-0.66 * S, L.casemateTopY + 0.07 * S, -L.halfL * 0.42);
    const driverHatch = makeMesh('driver_roof_hatch', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.23 * S, 0.07 * S], [0, 0.08 * S]], 12), matHullDark);
    driverHatch.position.set(0.42 * S, L.casemateTopY - 0.01 * S, L.halfL * 0.44);
    chassisPivot.add(deckLouvers, exhaustBox, driverHatch);

    let turretRes = null;
    if (hasTurret) {
        turretRes = buildElevatedTurret(chassisPivot, {
            scale: S, baseY: L.casemateTopY, turretZ: L.turretZ, frontDeckY: L.hullDeckY,
            barrelOffsetZ: 0.16 * S, trunnionHeight: 0.24 * S, cradleHalfW: 0.22 * S, recoilStroke: 0.12 * S
        }, { frame: matTrim, trim: matSteel, armor: matHullDark });

        const bustle = markNamedPart(makeMesh('turret_armor_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.28 * S, 0.62 * S, 0.026 * S, 2, 2.5)), matHull));
        bustle.position.set(0, 0.20 * S, -0.14 * S);
        const opticPod = makeMesh('turret_optic_pod', makeRecessedPanel(0.20 * S, 0.16 * S, 0.22 * S, 0.02 * S, 0.04 * S, 0.008 * S), matHullDark);
        opticPod.position.set(0.32 * S, 0.36 * S, 0.02 * S);
        const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.12 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
        opticLens.position.set(0.32 * S, 0.36 * S, 0.12 * S);
        const ammoBox = makeMesh('turret_ammo_box', makeRoundedBox(0.18 * S, 0.22 * S, 0.34 * S, 0.016 * S, 2, 2.4), matHullDark);
        ammoBox.position.set(-0.44 * S, 0.22 * S, -0.04 * S);
        turretRes.turretYaw.add(bustle, opticPod, opticLens, ammoBox);

        const receiverW = turretRes.cradleInnerHalfW * 1.75;
        const receiver = makeMesh('autocannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.20 * S, 0.44 * S, 0.018 * S, 2, 2.5)), matSteel);
        receiver.position.set(0, 0.02 * S, 0.06 * S);
        turretRes.barrelPitch.add(receiver);

        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 1.45, 0], [L.rBarrel * 1.35, 0.28 * S],
            [L.rBarrel * 0.92, 0.30 * S], [L.rBarrel * 0.80, 1.02 * S],
            [L.rBarrel * 1.25, 1.04 * S], [L.rBarrel * 1.25, 1.16 * S], [0, 1.16 * S]
        ], 10);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = markNamedPart(makeMesh('autocannon_barrel', barrelGeo, matSteel));
        turretRes.recoilPivot.add(barrelMesh);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turretRes.recoilPivot, [0, 0, 1.18 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    } else {
        const cupolaRing = markNamedPart(makeMesh('commander_cupola_ring', makeLatheProfile([[0, 0], [0.36 * S, 0], [0.34 * S, 0.14 * S], [0.28 * S, 0.16 * S], [0, 0.16 * S]], 14), matHullDark));
        cupolaRing.position.set(0, L.casemateTopY - 0.01 * S, L.turretZ);
        const roofCrate = makeMesh('roof_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.26 * S, 0.48 * S, 0.02 * S, 2, 2.4)), matTarp);
        roofCrate.position.set(-0.18 * S, L.casemateTopY + 0.12 * S, -0.26 * S);
        const roofRack = makeMesh('roof_stowage_rail', makeRoundedBox(0.84 * S, 0.06 * S, 0.62 * S, 0.012 * S, 1, 2.4), matSteel);
        roofRack.position.set(-0.18 * S, L.casemateTopY + 0.02 * S, -0.26 * S);
        chassisPivot.add(cupolaRing, roofCrate, roofRack);
    }

    // 9. Hero Asymmetry: Left Maritime Life Ring + Rear-Left Whip Antenna & Right Stowage Rack
    const ringGeo = new THREE.TorusGeometry(L.rLifeRing, 0.052 * S, 8, 16);
    ringGeo.rotateY(Math.PI * 0.5);
    const lifeRing = markNamedPart(makeMesh('maritime_life_ring', ringGeo, matAccent));
    lifeRing.position.set(L.casemateW * 0.5 + 0.055 * S, L.hullDeckY + 0.22 * S, -L.halfL * 0.52);
    chassisPivot.add(lifeRing);
    ringGeo.dispose();

    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) * 0.5;
        const band = makeMesh(`life_ring_band_${k}`, makeRoundedBox(0.115 * S, 0.055 * S, 0.055 * S, 0.01 * S, 1, 2.4), matWhiteStripe);
        band.position.set(
            L.casemateW * 0.5 + 0.055 * S,
            L.hullDeckY + 0.22 * S + Math.sin(ang) * L.rLifeRing,
            -L.halfL * 0.52 + Math.cos(ang) * L.rLifeRing
        );
        chassisPivot.add(band);
    }

    const antBase = makeMesh('comm_antenna_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.14 * S], [0, 0.14 * S]], 8), matTrim);
    antBase.position.set(L.casemateW * 0.5 - 0.10 * S, L.casemateTopY - 0.01 * S, -L.halfL + 0.34 * S);
    const antWhipGeo = makeTaperedTube([
        [0, 0, 0], [0.02 * S, 0.45 * S, -0.05 * S], [0.05 * S, 0.96 * S, -0.14 * S]
    ], [0.016 * S, 0.010 * S, 0.006 * S], 8, 6);
    const antWhip = makeMesh('comm_whip_antenna', antWhipGeo, matSteel);
    antWhip.position.set(L.casemateW * 0.5 - 0.10 * S, L.casemateTopY + 0.11 * S, -L.halfL + 0.34 * S);
    chassisPivot.add(antBase, antWhip);
    antWhipGeo.dispose();

    const rackBasket = makeMesh('flank_stowage_basket', makeRoundedBox(0.18 * S, 0.22 * S, 0.72 * S, 0.016 * S, 2, 2.4), matSteel);
    rackBasket.position.set(-L.casemateW * 0.5 - 0.08 * S, L.hullDeckY + 0.20 * S, -L.halfL * 0.48);
    const rolledTarpGeo = makeLatheProfile([[0, -0.26 * S], [0.095 * S, -0.26 * S], [0.10 * S, 0], [0.095 * S, 0.26 * S], [0, 0.26 * S]], 10);
    rolledTarpGeo.rotateX(Math.PI * 0.5);
    const rolledTarp = makeMesh('flank_rolled_tarp', rolledTarpGeo, matTarp);
    rolledTarp.position.set(-L.casemateW * 0.5 - 0.10 * S, L.hullDeckY + 0.30 * S, -L.halfL * 0.48);
    chassisPivot.add(rackBasket, rolledTarp);
    rolledTarpGeo.dispose();

    // 10. Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, [0.42 * S, L.hullDeckY - 0.18 * S, L.halfL * 0.36], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.rampHingeY + 0.08 * S, L.rearFaceZ + L.bayDepth * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('thruster_fx_1', chassisPivot, [0.78 * S, L.hullBotY + 0.24 * S, L.rearFaceZ - 0.22 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.78 * S, L.hullBotY + 0.24 * S, L.rearFaceZ - 0.22 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_craft_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_assault_ramp', type: 'box', parentNode: rampOffset,
        center: [0, L.rampH * 0.5, -0.048 * S], halfExtents: [L.rampW * 0.5, L.rampH * 0.5, 0.06 * S], layer: 'vehicle'
    });
    if (turretRes) {
        addCollider({
            name: 'col_craft_turret', type: 'box', parentNode: turretRes.turretYaw,
            center: [0, 0.22 * S, -0.06 * S], halfExtents: [0.46 * S, 0.22 * S, 0.40 * S], layer: 'vehicle'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontWheelZ - L.rearWheelZ).toFixed(4))
        }
    });
}