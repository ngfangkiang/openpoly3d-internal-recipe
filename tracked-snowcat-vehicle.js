// Asset: tracked_snowcat_vehicle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Dual wide snow tracks + openable cab + hydraulic snowplow

export const meta = {
    id: 'tracked_snowcat_vehicle',
    name: 'Tracked Snowcat Vehicle',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_plow', 'tracked_mobility'],
    sceneTags: ['vehicle', 'snowcat', 'tracked', 'arctic', 'expedition', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_orange', options: ['alpine_orange', 'polar_red', 'glacier_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.10, min: 3.70, max: 4.50, step: 0.20 },
        hasSnowPlow: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Orange Groomer', values: { colorway: 'alpine_orange', accentColor: '', chassisLength: 4.10, hasSnowPlow: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Polar Scout', values: { colorway: 'glacier_white', accentColor: '', chassisLength: 3.70, hasSnowPlow: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Expedition Open', values: { colorway: 'polar_red', accentColor: '', chassisLength: 4.50, hasSnowPlow: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Blizzard Rescue', values: { colorway: 'alpine_orange', accentColor: '#00E5FF', chassisLength: 4.30, hasSnowPlow: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Glacier Utility Open', values: { colorway: 'glacier_white', accentColor: '#FF9E2C', chassisLength: 3.90, hasSnowPlow: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arctic_research_outpost', 'polar_expedition_explorer', 'snowmobile_scout_rig', 'portable_weather_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleInterior, buildTrackAssembly, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCogPoints, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_orange', 'polar_red', 'glacier_white'], 'alpine_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.70, 4.50, 4.10);
    const hasSnowPlow = options.hasSnowPlow !== undefined ? Boolean(options.hasSnowPlow) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasSnowPlow, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_orange: { body: '#E56324', trim: '#252B33', plow: '#F2A922', accent: '#FF9E2C', jerry: '#C93B4B', badge: '#1F2630' },
        polar_red: { body: '#C93B4B', trim: '#232830', plow: '#E6B422', accent: '#FFB703', jerry: '#E56324', badge: '#1E242E' },
        glacier_white: { body: '#E8F0F7', trim: '#28303B', plow: '#E56324', accent: '#00E5FF', jerry: '#C93B4B', badge: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_orange;
    const lightHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        bodyW: 1.88 * S,
        rRoadWheel: 0.30 * S,
        rBogie: 0.25 * S,
        trackBeltW: 0.56 * S,
        trackBeltThick: 0.055 * S,
        trackCenterY: 0.355 * S,
        trackCenterX: 1.18 * S,
        trackFrontZ: chassisLength * 0.37 * S,
        trackRearZ: -chassisLength * 0.39 * S,
        chassisFloorY: 0.62 * S,
        doorBotY: 0.78 * S,
        beltlineY: 1.26 * S,
        roofY: 2.02 * S,
        cabFrontZ: chassisLength * 0.38 * S,
        cabRearZ: 0.02 * S,
        doorFrontZ: chassisLength * 0.38 * S - 0.16 * S,
        doorRearZ: 0.14 * S,
        rearDeckZ: -chassisLength * 0.46 * S,
        hasSnowPlow
    });

    const matBody = makeMat('mat_snowcat_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.65,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_snowcat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'panel_lines'
    });
    const matInterior = makeMat('mat_snowcat_interior', 'secondary_trim', {
        color: '#2B313A', roughness: 0.82, metalness: 0.04, microKind: 'leather'
    });
    const matPlow = makeMat('mat_snowcat_plow', 'primary_surface', {
        color: pal.plow, roughness: 0.36, metalness: 0.22, weathering: 'subtle'
    });
    const matTrackBelt = makeMat('mat_snowcat_track', 'secondary_trim', {
        color: '#20242A', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTrackGrouser = makeMat('mat_snowcat_grouser', 'metal_hardware', {
        color: '#6E7784', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_snowcat_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_snowcat_chrome', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matWheelHub = makeMat('mat_snowcat_hub', 'metal_hardware', {
        color: '#464F5B', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matJerry = makeMat('mat_snowcat_jerry', 'cloth_accent', {
        color: pal.jerry, roughness: 0.52, metalness: 0.04
    });
    const matGlass = makeMat('mat_snowcat_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_snowcat_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_snowcat_beacon', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.38,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_snowcat_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('decal_snowcat_side', (ctx, w, h) => {
        ctx.fillStyle = pal.badge;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2A922';
        for (let i = -2; i < 12; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 46, h - 38);
            ctx.lineTo(i * 46 + 24, h - 38);
            ctx.lineTo(i * 46 + 4, h);
            ctx.lineTo(i * 46 - 20, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 58);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('POLAR-04', 36, 84, 300);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ARCTIC TRACK CAT', 36, 146, 300);
        ctx.strokeStyle = '#8FD3F4';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(390, 152);
        ctx.lineTo(426, 76);
        ctx.lineTo(454, 126);
        ctx.lineTo(474, 96);
        ctx.lineTo(494, 152);
        ctx.closePath();
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

    const decalRoofMat = makeCanvasDecal('decal_snowcat_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(30, 36, 46, 0.88)';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#F2A922';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SC-04', w * 0.5, h * 0.52, w - 80);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_orange;
        const lx = rHex(applied.accentColor, p.accent);
        if (matByName.mat_snowcat_body) matByName.mat_snowcat_body.color.set(p.body);
        if (matByName.mat_snowcat_plow) matByName.mat_snowcat_plow.color.set(p.plow);
        if (matByName.mat_snowcat_jerry) matByName.mat_snowcat_jerry.color.set(p.jerry);
        if (matByName.mat_snowcat_beacon) {
            matByName.mat_snowcat_beacon.color.set(lx);
            setDayEmissive(matByName.mat_snowcat_beacon, lx, 0.38);
            setNightEmissive(matByName.mat_snowcat_beacon, lx, 1.75);
        }
    });

    // ---- 1. Single-Root Kinematic Chassis ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Central armored belly tub (runs full length cleanly between the wide tracks)
    const bellyH = 0.22 * S;
    const bellyTub = makeMesh('chassis_belly_tub', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.76, bellyH, L.length * 0.88, 0.03 * S, 2, 2.4)), matTrim);
    bellyTub.position.set(0, L.chassisFloorY - bellyH * 0.35, -0.02 * S);
    chassisPivot.add(markNamedPart(bellyTub));

    // Cab lower floor deck & side door sills (stops below doorBotY so door aperture stays fully open)
    const sillH = L.doorBotY - L.chassisFloorY;
    const cabFloor = makeMesh('cab_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, sillH, L.cabFrontZ - L.cabRearZ, 0.025 * S, 2, 2.5)), matBody);
    cabFloor.position.set(0, L.chassisFloorY + sillH * 0.5, (L.cabFrontZ + L.cabRearZ) * 0.5);
    chassisPivot.add(cabFloor);

    // Front nose cowl ahead of doors (doorFrontZ -> cabFrontZ)
    const noseDepth = Math.max(0.24 * S, L.cabFrontZ - L.doorFrontZ + 0.08 * S);
    const noseH = L.beltlineY - L.doorBotY;
    const frontNose = makeMesh('cab_front_nose', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, noseH, noseDepth, 0.04 * S, 2, 2.4, 0.94)), matBody);
    frontNose.position.set(0, L.doorBotY + noseH * 0.5, L.doorFrontZ + noseDepth * 0.5 - 0.02 * S);
    chassisPivot.add(markNamedPart(frontNose));

    // Front heavy steel bumper & radiator grille
    const frontBumper = makeMesh('front_bumper_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.04, 0.22 * S, 0.20 * S, 0.025 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.chassisFloorY + 0.12 * S, L.cabFrontZ + 0.06 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.bodyW * 0.54, 0.28 * S, 0.08 * S, 0.028 * S, 0.045 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.doorBotY + noseH * 0.48, L.cabFrontZ + 0.04 * S);
    chassisPivot.add(frontBumper, frontGrille);

    // Front brush guard bullbar
    const bullY = L.doorBotY + noseH * 0.42;
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`bullbar_post_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.42 * S, 0.055 * S, 0.012 * S, 1, 2.4), matTrim);
        post.position.set(sgn * 0.42 * S, bullY, L.cabFrontZ + 0.14 * S);
        chassisPivot.add(post);
    }
    const bullTop = makeMesh('bullbar_crossbar_top', makeRoundedBox(0.94 * S, 0.05 * S, 0.05 * S, 0.012 * S, 1, 2.4), matTrim);
    bullTop.position.set(0, bullY + 0.18 * S, L.cabFrontZ + 0.14 * S);
    chassisPivot.add(bullTop);

    // Cab rear bulkhead behind doors (cabRearZ -> doorRearZ)
    const rearWallD = Math.max(0.18 * S, L.doorRearZ - L.cabRearZ + 0.04 * S);
    const cabRearWall = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, noseH, rearWallD, 0.03 * S, 2, 2.4)), matBody);
    cabRearWall.position.set(0, L.doorBotY + noseH * 0.5, L.cabRearZ + rearWallD * 0.5);
    chassisPivot.add(cabRearWall);

    // Headlights & front amber corner markers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.doorBotY + noseH * 0.52;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, hlY, L.cabFrontZ + 0.038 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.10 * S, 0.028 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, hlY, L.cabFrontZ + 0.068 * S);
        const marker = makeMesh(`front_marker_${tag}`, makeRoundedBox(0.12 * S, 0.05 * S, 0.04 * S, 0.008 * S, 1, 2.5), matBeacon, false);
        marker.position.set(sgn * 0.84 * S, L.doorBotY + 0.08 * S, L.cabFrontZ + 0.05 * S);
        chassisPivot.add(hlBezel, hlLens, marker);
    }

    // ---- 2. Greenhouse, Openable Doors, Mirrors & Interior ----
    const gh = buildVehicleGreenhouse('snowcat_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.bodyW * 0.46, roofHalfW: L.bodyW * 0.40,
        frontBotZ: L.cabFrontZ - 0.04 * S, frontTopZ: L.cabFrontZ - 0.24 * S,
        rearBotZ: L.cabRearZ + 0.02 * S, rearTopZ: L.cabRearZ + 0.10 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.bodyW * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        // Side boarding stirrup step below door
        const stepBar = makeMesh(`cab_step_${side}`, makeRoundedBox(0.16 * S, 0.04 * S, 0.52 * S, 0.008 * S, 1, 2.4), matSteel);
        stepBar.position.set(sgn * (L.bodyW * 0.5 + 0.06 * S), L.chassisFloorY + 0.08 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepBar);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.bodyW, groundClearance: L.chassisFloorY, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatOffsetX: 0.40 * S, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.44, hudColor: lightHex
    }, { trim: matInterior, interior: matInterior, body: matBody, hardware: matSteel });

    // ---- 3. Expedition Roof Rack, Lightbar & Roof Decal ----
    const rackW = L.bodyW * 0.72;
    const rackD = (gh.frontTopZ - gh.rearTopZ) * 0.74;
    const rackCenterZ = (gh.frontTopZ + gh.rearTopZ) * 0.5 - 0.04 * S;
    const rackY = L.roofY + 0.09 * S;

    const rackFrame = makeMesh('roof_rack_frame', makeRecessedPanel(rackW, 0.08 * S, rackD, 0.055 * S, 0.06 * S, 0.010 * S, { upAxis: '+y' }), matTrim);
    rackFrame.position.set(0, rackY, rackCenterZ);
    chassisPivot.add(markNamedPart(rackFrame));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`roof_rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`, makeRoundedBox(0.05 * S, 0.10 * S, 0.06 * S, 0.008 * S, 1, 2.4), matTrim);
            foot.position.set(sx * (rackW * 0.44), L.roofY + 0.03 * S, rackCenterZ + sz * (rackD * 0.40));
            chassisPivot.add(foot);
        }
    }

    // Forward emergency beacon bar + twin roof spotlights
    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(1.06 * S, 0.05 * S, 0.22 * S, 0.012 * S, 1, 2.5), matTrim);
    beaconBase.position.set(0, L.roofY + 0.035 * S, gh.frontTopZ - 0.10 * S);
    const beaconLens = makeMesh('roof_beacon_bar', makeRoundedBox(0.96 * S, 0.09 * S, 0.16 * S, 0.022 * S, 2, 2.5), matBeacon, false);
    beaconLens.position.set(0, L.roofY + 0.095 * S, gh.frontTopZ - 0.10 * S);
    chassisPivot.add(beaconBase, beaconLens);

    for (const sgn of [-1, 1]) {
        const spotHousing = makeMesh(`roof_spot_housing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, 0.12 * S, 0.12 * S, 0.02 * S, 1, 2.4), matTrim);
        spotHousing.position.set(sgn * 0.62 * S, L.roofY + 0.07 * S, gh.frontTopZ - 0.08 * S);
        const spotLens = makeMesh(`roof_spot_lens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.08 * S, 0.025 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        spotLens.position.set(sgn * 0.62 * S, L.roofY + 0.07 * S, gh.frontTopZ - 0.015 * S);
        chassisPivot.add(spotHousing, spotLens);
    }

    // Roof unit ID decal (aft of lightbar: +V = -Z on '+y' face)
    mountSurfaceDecal('decal_snowcat_roof_id', gh.roofMesh, decalRoofMat, [0.74 * S, 0.36 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.14 * S], parent: chassisPivot
    });

    // ---- 4. Rear Expedition Cargo Deck, Engine Hood, Lockers & Hero Asymmetry ----
    const deckLen = L.cabRearZ - L.rearDeckZ;
    const deckCenterZ = (L.cabRearZ + L.rearDeckZ) * 0.5;
    const cargoBed = makeMesh('rear_cargo_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.96, 0.24 * S, deckLen, 0.025 * S, 2, 2.5)), matTrim);
    cargoBed.position.set(0, L.chassisFloorY + 0.14 * S, deckCenterZ);
    chassisPivot.add(markNamedPart(cargoBed));

    // Rear engine cowling housing immediately behind cab
    const engLen = deckLen * 0.44;
    const engZ = L.cabRearZ - engLen * 0.5 - 0.02 * S;
    const engCowl = makeMesh('engine_cowling_box', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.46 * S, engLen, 0.035 * S, 2, 2.4)), matBody);
    engCowl.position.set(0, L.chassisFloorY + 0.46 * S, engZ);
    const engVent = makeMesh('engine_top_vent', makeRecessedPanel(L.bodyW * 0.56, 0.06 * S, engLen * 0.62, 0.03 * S, 0.035 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    engVent.position.set(0, L.chassisFloorY + 0.69 * S, engZ);
    chassisPivot.add(markNamedPart(engCowl), engVent);

    // Mount 512px side livery decals cleanly on left & right engine cowling walls
    for (const side of ['l', 'r']) {
        mountSurfaceDecal(`decal_livery_${side}`, engCowl, decalSideMat, [engLen * 0.86, 0.34 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.005, parent: chassisPivot
        });
    }

    // Side utility storage lockers along aft deck
    const aftLen = deckLen * 0.48;
    const aftZ = L.rearDeckZ + aftLen * 0.5 + 0.04 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const locker = makeMesh(`rear_locker_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.42 * S, aftLen, 0.024 * S, 2, 2.4)), matBody);
        locker.position.set(sgn * (L.bodyW * 0.46 - 0.18 * S), L.chassisFloorY + 0.44 * S, aftZ);
        const lockerDoor = makeMesh(`rear_locker_panel_${tag}`, makeRecessedPanel(0.06 * S, 0.30 * S, aftLen * 0.78, 0.022 * S, 0.03 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        lockerDoor.position.set(sgn * (L.bodyW * 0.46 + 0.005 * S), L.chassisFloorY + 0.44 * S, aftZ);
        chassisPivot.add(locker, lockerDoor);
    }

    // Rear tailgate bar, tow hitch, taillights & work lamps
    const rearBumper = makeMesh('rear_bumper_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.98, 0.20 * S, 0.16 * S, 0.02 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.chassisFloorY + 0.16 * S, L.rearDeckZ - 0.04 * S);
    const towHitch = makeMesh('rear_tow_hitch', makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.02 * S, 1, 2.4), matSteel);
    towHitch.position.set(0, L.chassisFloorY + 0.14 * S, L.rearDeckZ - 0.14 * S);
    chassisPivot.add(rearBumper, towHitch);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.66 * S, L.chassisFloorY + 0.44 * S, L.rearDeckZ + 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.07 * S, 0.025 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.66 * S, L.chassisFloorY + 0.44 * S, L.rearDeckZ - 0.01 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // Hero Asymmetry 1 (Left side): Tall vertical chrome exhaust stack with heat shield behind cab
    const exGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 1.05 * S], [0.048 * S, 1.18 * S], [0, 1.18 * S]], 12);
    const exhaustStack = makeMesh('asymmetric_exhaust_stack', exGeo, matChrome);
    exhaustStack.position.set(L.bodyW * 0.42, L.chassisFloorY + 0.66 * S, L.cabRearZ - 0.10 * S);
    const heatShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.14 * S, 0.64 * S, 0.14 * S, 0.02 * S, 1, 2.4), matTrim);
    heatShield.position.set(L.bodyW * 0.42, L.chassisFloorY + 1.08 * S, L.cabRearZ - 0.10 * S);
    chassisPivot.add(markNamedPart(exhaustStack), heatShield);
    exGeo.dispose();

    // Hero Asymmetry 2 (Right side): Expedition fuel jerrycan + spare traction board + whip antenna
    const jerryCan = makeMesh('asymmetric_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.42 * S, 0.32 * S, 0.024 * S, 2, 2.4)), matJerry);
    jerryCan.position.set(-L.bodyW * 0.24, L.chassisFloorY + 0.46 * S, aftZ + 0.04 * S);
    const cargoCrate = makeMesh('expedition_gear_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.34 * S, 0.46 * S, 0.028 * S, 2, 2.4)), matPlow);
    cargoCrate.position.set(0.14 * S, L.chassisFloorY + 0.42 * S, aftZ - 0.02 * S);
    const antBase = makeMesh('antenna_base', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.012 * S, 1, 2.4), matTrim);
    antBase.position.set(-L.bodyW * 0.44, L.chassisFloorY + 0.66 * S, L.rearDeckZ + 0.12 * S);
    const antMastGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.006 * S, 1.35 * S], [0, 1.35 * S]], 8);
    const antMast = makeMesh('asymmetric_whip_antenna', antMastGeo, matSteel);
    antMast.position.set(-L.bodyW * 0.44, L.chassisFloorY + 0.68 * S, L.rearDeckZ + 0.12 * S);
    chassisPivot.add(jerryCan, cargoCrate, antBase, markNamedPart(antMast));
    antMastGeo.dispose();

    // ---- 5. Dual Wide Snow Track Assemblies, Drive Sprockets, Idlers & Bogies ----
    const sprocketPts = makeCogPoints(12, L.rRoadWheel * 0.96, L.rRoadWheel * 0.78, 0.48);
    const sprocketGeo = makeBeveledExtrude(sprocketPts, L.trackBeltW * 0.44, 0.014 * S, { axis: 'x', bevelSegments: 2 });
    const idlerGeo = makeLatheProfile([
        [0, -L.trackBeltW * 0.36], [L.rRoadWheel * 0.92, -L.trackBeltW * 0.36],
        [L.rRoadWheel * 0.92, L.trackBeltW * 0.36], [0, L.trackBeltW * 0.36]
    ], 16);
    idlerGeo.rotateZ(Math.PI * 0.5);
    const bogieGeo = makeLatheProfile([
        [0, -L.trackBeltW * 0.34], [L.rBogie, -L.trackBeltW * 0.34],
        [L.rBogie, L.trackBeltW * 0.34], [0, L.trackBeltW * 0.34]
    ], 14);
    bogieGeo.rotateZ(Math.PI * 0.5);

    const trackSpan = L.trackFrontZ - L.trackRearZ;
    const bogieZs = [L.trackRearZ + trackSpan * 0.34, L.trackRearZ + trackSpan * 0.66];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tx = sgn * L.trackCenterX;

        // Track belt & grousers (auto-exports trackPerimeter & trackUvScrollPerMeter)
        const trackAsm = buildTrackAssembly(
            `track_${side}`, chassisPivot,
            L.trackFrontZ, L.trackRearZ, L.trackCenterY,
            L.rRoadWheel, L.trackBeltW, L.trackBeltThick, 14,
            matTrackBelt, matTrackGrouser
        );
        trackAsm.position.x = tx;
        markNamedPart(trackAsm);

        // Longitudinal suspension beam + cross axles into belly tub
        const beam = makeMesh(`track_beam_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, trackSpan * 0.96, 0.02 * S, 1, 2.4)), matTrim);
        beam.position.set(tx - sgn * 0.04 * S, L.trackCenterY + 0.04 * S, (L.trackFrontZ + L.trackRearZ) * 0.5);
        chassisPivot.add(beam);

        makeStrutBetween(`axle_front_${side}`, [sgn * 0.45 * S, L.trackCenterY + 0.14 * S, L.trackFrontZ - 0.18 * S], [tx, L.trackCenterY, L.trackFrontZ], 0.055 * S, matTrim, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`axle_rear_${side}`, [sgn * 0.45 * S, L.trackCenterY + 0.14 * S, L.trackRearZ + 0.18 * S], [tx, L.trackCenterY, L.trackRearZ], 0.055 * S, matTrim, { embed: 0.03 * S, parent: chassisPivot });

        // Front idler wheel pivot
        const wheelFPivot = markNamedPart(mountPivotAtLocal(`wheel_f${side}_pivot`, chassisPivot, [tx, L.trackCenterY, L.trackFrontZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wheelFPivot.add(makeMesh(`idler_wheel_f${side}`, idlerGeo, matWheelHub));

        // Rear toothed drive sprocket pivot
        const wheelRPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [tx, L.trackCenterY, L.trackRearZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wheelRPivot.add(makeMesh(`drive_sprocket_r${side}`, sprocketGeo, matTrackGrouser));

        // Intermediate bogie road wheels + suspension swing-arms
        for (const [bi, bz] of bogieZs.entries()) {
            const bogieMesh = makeMesh(`bogie_wheel_${side}_${bi + 1}`, bogieGeo, matWheelHub);
            bogieMesh.position.set(tx, L.trackCenterY - 0.04 * S, bz);
            chassisPivot.add(bogieMesh);
            makeStrutBetween(`bogie_arm_${side}_${bi + 1}`, [sgn * 0.48 * S, L.chassisFloorY - 0.04 * S, bz], [tx, L.trackCenterY - 0.04 * S, bz], 0.042 * S, matTrim, { embed: 0.025 * S, parent: chassisPivot });
        }

        // Flared over-track snow fender mudguard (clear above track top)
        const fender = makeMesh(`track_fender_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackBeltW * 0.86, 0.06 * S, trackSpan * 0.88, 0.014 * S, 1, 2.5)), matTrim);
        fender.position.set(tx - sgn * 0.06 * S, L.trackCenterY + L.rRoadWheel + L.trackBeltThick + 0.08 * S, (L.trackFrontZ + L.trackRearZ) * 0.5);
        chassisPivot.add(fender);
    }
    sprocketGeo.dispose();
    idlerGeo.dispose();
    bogieGeo.dispose();

    // ---- 6. Articulated Front Hydraulic Snowplow (Structure Knob) ----
    let plowHost = null;
    if (L.hasSnowPlow) {
        const plowPivot = markNamedPart(mountPivotAtLocal('plow_pivot', chassisPivot, [0, L.chassisFloorY + 0.06 * S, L.cabFrontZ + 0.06 * S], {
            role: 'plow_lift', axes: ['x'], limitsDeg: { x: [-28, 12] }
        }));
        plowHost = makeOffsetGroup(plowPivot, 'plow_offset', { rot: [-openAmount * 0.34, 0, 0] });

        const plowW = L.trackCenterX * 2 + L.trackBeltW * 0.94;
        const plowProfile = [
            [0.44 * S, -0.44 * S],
            [0.54 * S, -0.44 * S],
            [0.48 * S, -0.20 * S],
            [0.44 * S, 0.06 * S],
            [0.52 * S, 0.34 * S],
            [0.64 * S, 0.48 * S],
            [0.54 * S, 0.52 * S],
            [0.36 * S, 0.34 * S],
            [0.32 * S, 0.04 * S],
            [0.36 * S, -0.24 * S]
        ];
        const bladeGeo = makeBeveledExtrude(plowProfile, plowW, 0.018 * S, { axis: 'x', bevelSegments: 2 });
        const bladeMesh = makeMesh('snowplow_moldboard', bakeConvexEdgeHighlight(bladeGeo), matPlow);
        plowHost.add(markNamedPart(bladeMesh));
        bladeGeo.dispose();

        // Lower bolted steel scraper edge
        const scraper = makeMesh('snowplow_scraper_edge', makeRoundedBox(plowW * 1.01, 0.09 * S, 0.08 * S, 0.010 * S, 1, 2.4), matSteel);
        scraper.position.set(0, -0.44 * S, 0.48 * S);
        plowHost.add(scraper);

        // Rear push A-frame struts & vertical reinforcing ribs
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`plow_push_arm_${tag}`, [sgn * 0.48 * S, 0, 0], [sgn * 0.62 * S, -0.18 * S, 0.36 * S], 0.048 * S, matTrim, { embed: 0.03 * S, parent: plowHost });
            const rib = makeMesh(`plow_rib_${tag}`, makeRoundedBox(0.06 * S, 0.72 * S, 0.16 * S, 0.012 * S, 1, 2.4), matTrim);
            rib.position.set(sgn * 0.62 * S, 0.02 * S, 0.30 * S);
            plowHost.add(rib);

            // Side snow containment wing + corner visibility guide pole
            const wing = makeMesh(`plow_wing_${tag}`, makeRoundedBox(0.06 * S, 0.74 * S, 0.28 * S, 0.012 * S, 1, 2.4), matPlow);
            wing.position.set(sgn * (plowW * 0.5 + 0.01 * S), -0.02 * S, 0.56 * S);
            const guidePole = makeMesh(`plow_marker_pole_${tag}`, makeRoundedBox(0.032 * S, 0.42 * S, 0.032 * S, 0.008 * S, 1, 2.4), matBeacon, false);
            guidePole.position.set(sgn * (plowW * 0.5 - 0.04 * S), 0.68 * S, 0.56 * S);
            plowHost.add(wing, guidePole);

            // Coupled telescoping hydraulic lift pistons (look_at_pair across plow_pivot)
            buildTelescopingPiston(
                `plow_lift_piston_${tag}`,
                chassisPivot, [sgn * 0.46 * S, L.beltlineY - 0.12 * S, L.cabFrontZ + 0.06 * S],
                plowHost, [sgn * 0.46 * S, 0.30 * S, 0.32 * S],
                [0.036 * S, 0.022 * S],
                { cylinder: matTrim, rod: matChrome },
                { maxStrokeRatio: 1.8 }
            );
        }

        addSocket('plow_tip', plowHost, [0, -0.36 * S, 0.58 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
        addAutoCollider(plowHost, { name: 'col_snowcat_plow', type: 'box', parentNode: plowHost, layer: 'vehicle' });
    }

    // ---- 7. Standard Sockets & Physics Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.40 * S, L.chassisFloorY + 0.36 * S, (L.doorFrontZ + L.doorRearZ) * 0.44], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.chassisFloorY + 0.28 * S, aftZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', chassisPivot, [0, rackY + 0.04 * S, rackCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_snowcat_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rRoadWheel.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}