// Asset: post_apocalyptic_car_wreck | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi post-apocalyptic wrecked sedan on cracked asphalt plinth with popped hood,
// missing front-right wheel on cinderblock cribbing, salvage barricade, overgrown weeds, and night embers.

export const meta = {
    id: 'post_apocalyptic_car_wreck',
    name: 'Post-Apocalyptic Car Wreck',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environmental_cover', 'destructible_prop', 'night_embers'],
    sceneTags: ['post_apocalyptic', 'car_wreck', 'ruin', 'wasteland', 'cover', 'vehicle_ruin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_sedan', options: ['rust_sedan', 'oxidized_teal', 'scorched_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wreckLength: { type: 'number', group: 'proportion', default: 3.85, min: 3.45, max: 4.25, step: 0.2 },
        hasBarricadeAndFoliage: { type: 'boolean', group: 'structure', default: true },
        hasPoppedHood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rust Belt Sedan', values: { colorway: 'rust_sedan', accentColor: '', wreckLength: 3.85, hasBarricadeAndFoliage: true, hasPoppedHood: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Compact Hulk', values: { colorway: 'oxidized_teal', accentColor: '', wreckLength: 3.45, hasBarricadeAndFoliage: false, hasPoppedHood: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Fortified Cruiser Wreck', values: { colorway: 'rust_sedan', accentColor: '', wreckLength: 4.25, hasBarricadeAndFoliage: true, hasPoppedHood: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Smoldering Night Wreck', values: { colorway: 'scorched_olive', accentColor: '#FF6B2B', wreckLength: 4.05, hasBarricadeAndFoliage: true, hasPoppedHood: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sealed Barricade Shell', values: { colorway: 'oxidized_teal', accentColor: '#FF9E2C', wreckLength: 3.65, hasBarricadeAndFoliage: true, hasPoppedHood: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wasteland_scrap_barricade', 'rusted_highway_signpost', 'overgrown_fuel_pump', 'salvage_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_sedan', 'oxidized_teal', 'scorched_olive'], 'rust_sedan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wreckLength = clamp(options.wreckLength, 3.45, 4.25, 3.85);
    const hasBarricadeAndFoliage = options.hasBarricadeAndFoliage !== undefined ? Boolean(options.hasBarricadeAndFoliage) : true;
    const hasPoppedHood = options.hasPoppedHood !== undefined ? Boolean(options.hasPoppedHood) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wreckLength, hasBarricadeAndFoliage, hasPoppedHood, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_sedan: { body: '#9B4D36', rust: '#6E3524', trim: '#34383F', scrap: '#7D6A58', sign: '#D99B26', weed: '#5A7A3E', ember: '#FF6B2B' },
        oxidized_teal: { body: '#4A7370', rust: '#7A402A', trim: '#2E343B', scrap: '#6B6E68', sign: '#D99B26', weed: '#628044', ember: '#FF8A2B' },
        scorched_olive: { body: '#586044', rust: '#5E3426', trim: '#25282E', scrap: '#64584C', sign: '#C98A24', weed: '#4D6B36', ember: '#FF5522' }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_sedan;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        length: wreckLength * S,
        width: 1.86 * S,
        groundClearance: 0.20 * S,
        beltlineY: 0.84 * S,
        roofY: 1.54 * S,
        rWheel: 0.38 * S,
        tireW: 0.28 * S,
        frontAxleZ: wreckLength * 0.305 * S,
        rearAxleZ: -wreckLength * 0.305 * S,
        trackHalfW: 0.80 * S,
        doorFrontZ: 0.58 * S,
        doorRearZ: -0.28 * S,
        plinthW: 3.25 * S,
        plinthH: 0.16 * S,
        plinthD: (wreckLength + 1.18) * S
    });

    const matAsphalt = makeMat('mat_wreck_asphalt', 'stone_mineral', { color: '#3B3F46', roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matConcrete = makeMat('mat_wreck_concrete', 'stone_mineral', { color: '#7D807C', roughness: 0.88, metalness: 0.02 });
    const matBody = makeMat('mat_wreck_body', 'primary_surface', { color: pal.body, roughness: 0.72, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle' });
    const matRust = makeMat('mat_wreck_rust', 'secondary_trim', { color: pal.rust, roughness: 0.84, metalness: 0.22, weathering: 'subtle' });
    const matTrim = makeMat('mat_wreck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.06, microKind: 'rubber' });
    const matTire = makeMat('mat_wreck_tire', 'secondary_trim', { color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_wreck_rim', 'metal_hardware', { color: '#7A746C', roughness: 0.44, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_wreck_rotor', 'metal_hardware', { color: '#5E4B42', roughness: 0.56, metalness: 0.48, hdrMetalness: 0.78, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_wreck_caliper', 'secondary_trim', { color: pal.rust, roughness: 0.62, metalness: 0.30, aoAxis: 'radial_x' });
    const matScrapMetal = makeMat('mat_wreck_scrap', 'metal_hardware', { color: pal.scrap, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84 });
    const matChrome = makeMat('mat_wreck_chrome', 'metal_hardware', { color: '#B4BCC4', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_wreck_glass', 'glass_clear', { color: '#6E8894', roughness: 0.14, metalness: 0.12, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matWeed = makeMat('mat_wreck_weed', 'primary_surface', { color: pal.weed, roughness: 0.84, metalness: 0.02 });
    const matJerrycan = makeMat('mat_wreck_jerrycan', 'cloth_accent', { color: '#B83B32', roughness: 0.58, metalness: 0.12 });
    const matSign = makeMat('mat_wreck_sign_metal', 'metal_hardware', { color: pal.sign, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.68 });
    const matEmber = makeMat('mat_wreck_ember', 'emissive_core', {
        color: emberHex, roughness: 0.18, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.18, nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailGlow = makeMat('mat_wreck_taillight', 'emissive_core', {
        color: '#D93228', roughness: 0.16, metalness: 0.05,
        emissive: '#D93228', emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: '#D93228', dayEmissiveIntensity: 0.15, nightEmissive: '#D93228', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_sedan;
        const ex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_wreck_body) matByName.mat_wreck_body.color.set(p.body);
        if (matByName.mat_wreck_rust) matByName.mat_wreck_rust.color.set(p.rust);
        if (matByName.mat_wreck_scrap) matByName.mat_wreck_scrap.color.set(p.scrap);
        if (matByName.mat_wreck_weed) matByName.mat_wreck_weed.color.set(p.weed);
        if (matByName.mat_wreck_ember) {
            matByName.mat_wreck_ember.color.set(ex);
            setDayEmissive(matByName.mat_wreck_ember, ex, 0.18);
            setNightEmissive(matByName.mat_wreck_ember, ex, 1.55);
        }
    });

    // 1. Grounded cracked asphalt diorama plinth + curb & rubble
    const plinth = markNamedPart(makeMesh('wreck_asphalt_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matAsphalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthSubRim = makeMesh('wreck_plinth_subrim', makeRoundedBox(L.plinthW - 0.10 * S, 0.05 * S, L.plinthD - 0.10 * S, 0.02 * S, 1, 2.5), matConcrete);
    plinthSubRim.position.set(0, 0.025 * S, 0);
    animGroup.add(plinthSubRim);

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 1.45 * S, 0.03 * S, 2, 2.4));
    const curbFront = makeMesh('wreck_broken_curb_f', curbGeo, matConcrete);
    curbFront.position.set(-L.plinthW * 0.41, L.plinthH + 0.045 * S, 0.78 * S);
    curbFront.rotation.set(0.02, 0.08, -0.04);
    const curbRear = makeMesh('wreck_broken_curb_r', curbGeo, matConcrete);
    curbRear.position.set(-L.plinthW * 0.42, L.plinthH + 0.038 * S, -1.05 * S);
    curbRear.rotation.set(-0.03, -0.06, 0.03);
    animGroup.add(curbFront, curbRear);
    curbGeo.dispose();

    // Cinderblock cribbing supporting the missing front-right (-X, +Z) wheel hub
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.16 * S, 0.22 * S, 0.02 * S, 2, 2.5));
    const blockBot = makeMesh('cribbing_block_bot', blockGeo, matConcrete);
    blockBot.position.set(-L.trackHalfW + 0.06 * S, L.plinthH + 0.065 * S, L.frontAxleZ);
    blockBot.rotation.y = 0.14;
    const blockTop = makeMesh('cribbing_block_top', blockGeo, matConcrete);
    blockTop.position.set(-L.trackHalfW + 0.05 * S, L.plinthH + 0.21 * S, L.frontAxleZ + 0.02 * S);
    blockTop.rotation.y = -0.22;
    animGroup.add(blockBot, blockTop);
    blockGeo.dispose();

    // Scattered concrete rubble boulders strictly inside plinth footprint
    const rubbleCoords = [
        [1.18 * S, 1.48 * S, 0.15 * S], [-1.18 * S, 1.62 * S, 0.18 * S],
        [1.24 * S, -1.52 * S, 0.16 * S], [-1.12 * S, -1.78 * S, 0.14 * S]
    ];
    for (const [idx, [rx, rz, rr]] of rubbleCoords.entries()) {
        const rockGeo = makeSmoothBlob(rr, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.1, seed: 101 + idx * 17 });
        const rock = makeMesh(`wreck_rubble_${idx + 1}`, rockGeo, matConcrete);
        rock.position.set(rx, L.plinthH + rr * 0.36, rz);
        rock.rotation.y = rand() * Math.PI;
        animGroup.add(rock);
        rockGeo.dispose();
    }

    // 2. Tilted Wrecked Sedan Body Group (sits firmly on plinth + cribbing)
    const wreckBodyGroup = markNamedPart(makeGroup('wreck_chassis_group'));
    wreckBodyGroup.position.set(0.04 * S, L.plinthH - 0.055 * S, 0);
    wreckBodyGroup.rotation.set(0.032, -0.06, 0.072);
    animGroup.add(wreckBodyGroup);

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('wreck_lower_chassis', chassisGeo, matBody));
    wreckBodyGroup.add(lowerChassis);
    chassisGeo.dispose();

    // Rusted fender patch & rocker rust trim
    const rustPatchL = makeMesh('wreck_rust_patch_l', makeRoundedBox(0.05 * S, 0.24 * S, 0.72 * S, 0.012 * S, 2, 2.5), matRust);
    rustPatchL.position.set(L.width * 0.5 + 0.008 * S, L.groundClearance + 0.26 * S, -0.88 * S);
    const rustPatchR = makeMesh('wreck_rust_patch_r', makeRoundedBox(0.05 * S, 0.22 * S, 0.68 * S, 0.012 * S, 2, 2.5), matRust);
    rustPatchR.position.set(-(L.width * 0.5 + 0.008 * S), L.groundClearance + 0.28 * S, 0.92 * S);
    wreckBodyGroup.add(rustPatchL, rustPatchR);

    // Bent front & rear bumpers + recessed grille & trunk panel
    const frontBumper = markNamedPart(makeMesh('wreck_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.14 * S, 0.20 * S, 0.024 * S, 2, 2.5)), matChrome));
    frontBumper.position.set(0.03 * S, L.groundClearance + 0.09 * S, L.length * 0.5 + 0.03 * S);
    frontBumper.rotation.set(0.04, 0.03, -0.055);
    const frontGrille = makeMesh('wreck_front_grille', makeRecessedPanel(L.width * 0.54, 0.21 * S, 0.08 * S, 0.022 * S, 0.045 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.30 * S, L.length * 0.5 - 0.008 * S);
    const rearBumper = markNamedPart(makeMesh('wreck_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.14 * S, 0.19 * S, 0.022 * S, 2, 2.5)), matChrome));
    rearBumper.position.set(-0.02 * S, L.groundClearance + 0.10 * S, -(L.length * 0.5 + 0.025 * S));
    rearBumper.rotation.set(-0.03, -0.04, 0.048);
    wreckBodyGroup.add(frontBumper, frontGrille, rearBumper);

    // Rear license plate mount + 512px weathered license decal
    const plateHost = makeMesh('wreck_license_plate', makeRoundedBox(0.38 * S, 0.18 * S, 0.035 * S, 0.008 * S, 1, 2.6), matScrapMetal);
    plateHost.position.set(0, L.groundClearance + 0.36 * S, -(L.length * 0.5 + 0.005 * S));
    plateHost.rotation.z = 0.06;
    wreckBodyGroup.add(plateHost);

    const plateDecalMat = makeCanvasDecal('mat_wreck_plate_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#C9963A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3B281A';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#5E321F';
        ctx2d.fillRect(0, 0, w * 0.24, h * 0.36);
        ctx2d.fillRect(w * 0.72, h * 0.65, w * 0.28, h * 0.35);
        ctx2d.fillStyle = '#23201E';
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WST-049', w * 0.5, h * 0.54, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.68, metalness: 0.15 });
    mountSurfaceDecal('wreck_plate_graphics', plateHost, plateDecalMat, [0.34 * S, 0.15 * S], { face: '-z', surfaceOffset: 0.0045, parent: wreckBodyGroup });

    // Crooked rusted exhaust tailpipe (closed watertight lathe)
    const exhaustGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.28 * S], [0, 0.28 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('wreck_exhaust_pipe', exhaustGeo, matRust);
    exhaustPipe.position.set(0.50 * S, L.groundClearance + 0.04 * S, -(L.length * 0.5 + 0.10 * S));
    exhaustPipe.rotation.set(0.14, 0.18, 0);
    wreckBodyGroup.add(exhaustPipe);
    exhaustGeo.dispose();

    // Headlights (left intact flickering amber, right shattered dark socket) & Taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.21 * S;
        const hlBezel = makeMesh(`wreck_hl_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.075 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.60 * S, hlY, L.length * 0.5 - 0.01 * S);
        wreckBodyGroup.add(hlBezel);
        if (sgn > 0) {
            const hlLens = makeMesh('wreck_hl_lens_l', makeRoundedBox(0.24 * S, 0.08 * S, 0.025 * S, 0.008 * S, 1, 2.6), matEmber, false);
            hlLens.position.set(sgn * 0.60 * S, hlY, L.length * 0.5 + 0.016 * S);
            wreckBodyGroup.add(hlLens);
        }
        const tlBezel = makeMesh(`wreck_tl_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.12 * S, 0.068 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.60 * S, L.beltlineY - 0.16 * S, -(L.length * 0.5 - 0.01 * S));
        wreckBodyGroup.add(tlBezel);
        if (sgn < 0) {
            const tlLens = makeMesh('wreck_tl_lens_r', makeRoundedBox(0.24 * S, 0.07 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailGlow, false);
            tlLens.position.set(sgn * 0.60 * S, L.beltlineY - 0.16 * S, -(L.length * 0.5 + 0.014 * S));
            wreckBodyGroup.add(tlLens);
        }
    }

    // Greenhouse, ajar doors (openAmount baked into doorHost offset), side mirror, and stripped interior
    const gh = buildVehicleGreenhouse('wreck_greenhouse', wreckBodyGroup, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.20 * S, rearBotZ: -1.12 * S, rearTopZ: -0.78 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const doorL = buildArticulatedVehicleDoor('l', wreckBodyGroup, {
        scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
        doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount: 0.42
    }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
    buildVehicleSideMirror('l', doorL, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

    buildArticulatedVehicleDoor('r', wreckBodyGroup, {
        scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
        doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount: 0.08
    }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });

    buildVehicleInterior(wreckBodyGroup, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: emberHex
    }, { trim: matTrim });

    // Welded salvage roof rack for top-down silhouette interest
    const rackW = L.width * 0.64;
    const rackD = 0.86 * S;
    const rackY = L.roofY + 0.095 * S;
    const rackZ = -0.26 * S;
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`wreck_roof_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.055 * S, rackD, 0.014 * S, 1, 2.5), matScrapMetal);
        rail.position.set(sgn * rackW * 0.48, rackY, rackZ);
        wreckBodyGroup.add(rail);
        for (const dz of [-rackD * 0.36, rackD * 0.36]) {
            makeStrutBetween(`wreck_rack_foot_${sgn > 0 ? 'l' : 'r'}_${dz > 0 ? 'f' : 'b'}`,
                [sgn * rackW * 0.48, L.roofY - 0.01 * S, rackZ + dz],
                [sgn * rackW * 0.48, rackY, rackZ + dz],
                0.022 * S, matRust, { parent: wreckBodyGroup, embed: 0.015 * S });
        }
    }
    for (const [ci, cz] of [[-0.32 * S], [0], [0.32 * S]].entries()) {
        const bar = makeMesh(`wreck_roof_crossbar_${ci + 1}`, makeRoundedBox(rackW, 0.04 * S, 0.05 * S, 0.01 * S, 1, 2.5), matRust);
        bar.position.set(0, rackY - 0.008 * S, rackZ + cz);
        wreckBodyGroup.add(bar);
    }

    // 3. Engine Bay & Popped Hood vs. Closed Patched Hood
    const hoodZCenter = L.doorFrontZ + (L.length * 0.5 - L.doorFrontZ) * 0.48;
    const hoodLen = (L.length * 0.5 - L.doorFrontZ) * 0.90;
    const hoodW = L.width * 0.74;
    if (hasPoppedHood) {
        const bayRim = markNamedPart(makeMesh('wreck_engine_bay', makeRecessedPanel(hoodW * 0.92, 0.14 * S, hoodLen * 0.86, 0.06 * S, 0.10 * S, 0.01 * S, { upAxis: '+y' }), matTrim));
        bayRim.position.set(0, L.beltlineY - 0.02 * S, hoodZCenter);
        wreckBodyGroup.add(bayRim);

        const engBlock = markNamedPart(makeMesh('wreck_engine_block', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.30 * S, 0.54 * S, 0.03 * S, 2, 2.4)), matScrapMetal));
        engBlock.position.set(0, L.beltlineY + 0.04 * S, hoodZCenter);
        const airFilterGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.17 * S, 0.08 * S], [0.14 * S, 0.10 * S], [0, 0.10 * S]], 12);
        const airFilter = makeMesh('wreck_air_filter', airFilterGeo, matRust);
        airFilter.position.set(0.02 * S, L.beltlineY + 0.18 * S, hoodZCenter - 0.04 * S);
        airFilterGeo.dispose();

        const radiator = makeMesh('wreck_radiator', makeRoundedBox(0.76 * S, 0.24 * S, 0.09 * S, 0.018 * S, 2, 2.5), matRust);
        radiator.position.set(0, L.beltlineY + 0.02 * S, L.length * 0.5 - 0.20 * S);
        const battery = makeMesh('wreck_battery_box', makeRoundedBox(0.22 * S, 0.18 * S, 0.26 * S, 0.016 * S, 1, 2.5), matTrim);
        battery.position.set(0.42 * S, L.beltlineY + 0.02 * S, hoodZCenter + 0.06 * S);

        const hoseGeo = makeTaperedTube([
            [0.08 * S, L.beltlineY + 0.14 * S, hoodZCenter + 0.12 * S],
            [0.24 * S, L.beltlineY + 0.22 * S, hoodZCenter + 0.28 * S],
            [0.18 * S, L.beltlineY + 0.06 * S, L.length * 0.5 - 0.22 * S]
        ], 0.028 * S, 10, 6);
        const coolantHose = makeMesh('wreck_coolant_hose', hoseGeo, matTrim);
        hoseGeo.dispose();

        const emberBed = makeMesh('wreck_engine_embers', makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.22, scaleX: 1.5, scaleY: 0.45, scaleZ: 1.3, seed: 77 }), matEmber, false);
        emberBed.position.set(-0.08 * S, L.beltlineY + 0.18 * S, hoodZCenter + 0.14 * S);
        wreckBodyGroup.add(engBlock, airFilter, radiator, battery, coolantHose, emberBed);

        // Tilted open hood lid + iron prop rod
        const hoodPivotLocalZ = L.doorFrontZ + 0.06 * S;
        const hoodPivotLocalY = L.beltlineY + 0.04 * S;
        const hoodOpenAngle = -0.58;
        const hoodMidOffset = hoodLen * 0.5;
        const hoodLid = markNamedPart(makeMesh('wreck_popped_hood', bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.055 * S, hoodLen, 0.018 * S, 2, 2.5)), matBody));
        hoodLid.position.set(0, hoodPivotLocalY + Math.sin(-hoodOpenAngle) * hoodMidOffset, hoodPivotLocalZ + Math.cos(-hoodOpenAngle) * hoodMidOffset);
        hoodLid.rotation.set(hoodOpenAngle, 0, 0.03);
        wreckBodyGroup.add(hoodLid);

        const propTopY = hoodPivotLocalY + Math.sin(-hoodOpenAngle) * (hoodLen * 0.76);
        const propTopZ = hoodPivotLocalZ + Math.cos(-hoodOpenAngle) * (hoodLen * 0.76);
        makeStrutBetween('wreck_hood_prop_rod', [0.34 * S, L.beltlineY + 0.02 * S, hoodZCenter + 0.28 * S], [0.34 * S, propTopY, propTopZ], 0.014 * S, matChrome, { parent: wreckBodyGroup, embed: 0.02 * S });
    } else {
        const closedHood = markNamedPart(makeMesh('wreck_closed_hood', bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.055 * S, hoodLen, 0.018 * S, 2, 2.5)), matBody));
        closedHood.position.set(0, L.beltlineY + 0.015 * S, hoodZCenter);
        closedHood.rotation.set(0.05, 0, -0.02);
        const hoodPatch = makeMesh('wreck_hood_scrap_patch', makeRoundedBox(hoodW * 0.56, 0.032 * S, hoodLen * 0.48, 0.008 * S, 1, 2.5), matRust);
        hoodPatch.position.set(-0.14 * S, L.beltlineY + 0.045 * S, hoodZCenter + 0.06 * S);
        hoodPatch.rotation.set(0.05, 0.14, -0.02);
        wreckBodyGroup.add(closedHood, hoodPatch);

        const hoodStripeMat = makeCanvasDecal('mat_wreck_hood_stripe', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3B342E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#D99B26';
            for (let i = -2; i < 8; i++) {
                ctx2d.beginPath();
                ctx2d.moveTo(i * 96, 0);
                ctx2d.lineTo(i * 96 + 44, 0);
                ctx2d.lineTo(i * 96 - 36, h);
                ctx2d.lineTo(i * 96 - 80, h);
                ctx2d.closePath();
                ctx2d.fill();
            }
        }, { width: 512, height: 256, roughness: 0.72, metalness: 0.1 });
        mountSurfaceDecal('wreck_hood_hazard', hoodPatch, hoodStripeMat, [hoodW * 0.48, hoodLen * 0.38], { face: '+y', surfaceOffset: 0.0045, parent: wreckBodyGroup });
    }

    // 4. Three Mounted Wheels + One Missing Front-Right Brake Hub + Detached Leaning Wheel
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        makeStrutBetween(`wreck_axle_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matRust, { parent: wreckBodyGroup });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`wreck_fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.01 * S), L.rWheel, zPos);
            wreckBodyGroup.add(flare);

            if (axleTag === 'f' && side === 'r') {
                // Exposed rusted brake rotor hub on missing wheel corner
                const hubGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.08 * S, 0.08 * S], [0, 0.08 * S]], 12);
                hubGeo.rotateZ(Math.PI * 0.5);
                const hub = makeMesh('wreck_exposed_hub_fr', hubGeo, matRotor);
                hub.position.set(sgn * L.trackHalfW, L.rWheel, zPos);
                wreckBodyGroup.add(hub);
                hubGeo.dispose();
            } else {
                const wheelHost = makeGroup(`wreck_wheel_host_${axleTag}${side}`);
                wheelHost.position.set(sgn * L.trackHalfW, L.rWheel, zPos);
                if (axleTag === 'f' && side === 'l') wheelHost.rotation.y = 0.24;
                wreckBodyGroup.add(wheelHost);
                buildVehicleWheel(`wreck_wheel_${axleTag}${side}`, wheelHost, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
            }
        }
    }
    flareGeo.dispose();

    // Detached spare wheel propped securely on the asphalt plinth near front-right
    const looseWheelHost = markNamedPart(makeGroup('wreck_detached_wheel'));
    looseWheelHost.position.set(-L.width * 0.60, L.plinthH + L.tireW * 0.44, L.frontAxleZ + 0.56 * S);
    looseWheelHost.rotation.set(0.18, 0.42, Math.PI * 0.46);
    animGroup.add(looseWheelHost);
    buildVehicleWheel('wreck_loose_wheel', looseWheelHost, { scale: S, wheelR: L.rWheel * 0.96, tireW: L.tireW, side: 'r' }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // 5. Salvage Barricade Plates, Tilted Hazard Road Sign, Jerrycan & Overgrown Wasteland Foliage
    if (hasBarricadeAndFoliage) {
        // Welded corrugated scrap barricade shield on +X driver flank
        const shieldPlate = markNamedPart(makeMesh('wreck_scrap_barricade', bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.78 * S, 1.38 * S, 0.018 * S, 2, 2.4)), matScrapMetal));
        shieldPlate.position.set(L.width * 0.56, L.plinthH + 0.42 * S, -0.78 * S);
        shieldPlate.rotation.set(0.03, -0.10, -0.14);
        animGroup.add(shieldPlate);

        for (const dz of [-0.42 * S, 0.42 * S]) {
            makeStrutBetween(`barricade_brace_${dz > 0 ? 'f' : 'b'}`,
                [L.width * 0.46, L.plinthH + 0.56 * S, -0.78 * S + dz],
                [L.width * 0.62, L.plinthH + 0.04 * S, -0.78 * S + dz],
                0.022 * S, matRust, { parent: animGroup, embed: 0.02 * S });
        }

        // Tilted wasteland diamond warning signpost strictly inside plinth bounds
        const signX = L.plinthW * 0.36;
        const signZ = L.plinthD * 0.36;
        const rPole = 0.032 * S;
        makeStrutBetween('wreck_sign_post', [signX, L.plinthH - 0.02 * S, signZ], [signX + 0.14 * S, L.plinthH + 1.56 * S, signZ - 0.06 * S], rPole, matRust, { parent: animGroup, embed: 0.02 * S });
        const signPlate = markNamedPart(makeMesh('wreck_warning_sign', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.56 * S, 0.042 * S, 0.014 * S, 2, 2.5)), matSign));
        signPlate.position.set(signX + 0.13 * S, L.plinthH + 1.34 * S, signZ - 0.03 * S);
        signPlate.rotation.set(0.04, -0.34, Math.PI * 0.25 - 0.08);
        animGroup.add(signPlate);

        const signDecalMat = makeCanvasDecal('mat_wreck_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#D99B26';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1E1C1A';
            ctx2d.lineWidth = 26;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            ctx2d.fillStyle = '#1E1C1A';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.22);
            ctx2d.lineTo(w * 0.78, h * 0.74);
            ctx2d.lineTo(w * 0.22, h * 0.74);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#D99B26';
            ctx2d.font = 'bold 165px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('!', w * 0.5, h * 0.56, w * 0.4);
        }, { width: 512, height: 512, roughness: 0.52, metalness: 0.18 });
        mountSurfaceDecal('wreck_sign_face', signPlate, signDecalMat, [0.50 * S, 0.50 * S], { face: '+z', surfaceOffset: 0.0045, parent: animGroup });

        // Salvage fuel jerrycan near rear-left corner
        const jerrycan = markNamedPart(makeMesh('wreck_salvage_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.44 * S, 0.34 * S, 0.032 * S, 2, 2.4)), matJerrycan));
        jerrycan.position.set(0.92 * S, L.plinthH + 0.20 * S, -L.length * 0.5 - 0.14 * S);
        jerrycan.rotation.y = 0.52;
        animGroup.add(jerrycan);

        // Overgrown wasteland shrubs & alpha-cutout grass tufts around plinth edges
        const shrubSpec = [
            [1.14 * S, 0.96 * S, 0.26 * S],
            [-1.12 * S, -0.45 * S, 0.30 * S],
            [0.62 * S, -L.length * 0.5 - 0.24 * S, 0.22 * S]
        ];
        for (const [si, [bx, bz, br]] of shrubSpec.entries()) {
            const sGeo = makeSmoothBlob(br, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.15, seed: 41 + si * 23 });
            const shrub = makeMesh(`wreck_overgrown_shrub_${si + 1}`, sGeo, matWeed);
            shrub.position.set(bx, L.plinthH + br * 0.52, bz);
            animGroup.add(shrub);
            sGeo.dispose();
        }

        const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, seed: 19, baseColor: '#4B5E32', tipColor: '#8B9A4C' });
        const matGrassCard = makeMat('mat_wreck_grass_card', 'primary_surface', {
            color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.86, metalness: 0.0, side: THREE.DoubleSide, aoBottom: 0.48
        });
        for (const [gi, [gx, gz]] of [[0.98 * S, 1.32 * S], [-0.96 * S, 1.18 * S], [-1.06 * S, -1.24 * S], [1.08 * S, -1.30 * S]].entries()) {
            const clump = makeGroundFoliageClump(`wreck_grass_tuft_${gi + 1}`, matGrassCard, { blades: 5, width: 0.34 * S, height: 0.38 * S, tiltDeg: 18 });
            clump.position.set(gx, L.plinthH - 0.01 * S, gz);
            clump.rotation.y = rand() * Math.PI;
            animGroup.add(clump);
        }
    }

    // 6. Standard Nature/Structure Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.44], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', wreckBodyGroup, [0, L.roofY + 0.10 * S, -0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_smoke', wreckBodyGroup, [0, L.beltlineY + 0.14 * S, hoodZCenter], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinth, { name: 'col_wreck_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(wreckBodyGroup, { name: 'col_wreck_chassis', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}