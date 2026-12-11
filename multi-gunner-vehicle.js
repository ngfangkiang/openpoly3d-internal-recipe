// Asset: multi_gunner_vehicle | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Multi-Gunner 4x4/6x6 Assault Carrier

export const meta = {
    id: 'multi_gunner_vehicle',
    name: 'Multi-Gunner Tactical Vehicle',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'turret_aim', 'multi_gunner'],
    sceneTags: ['vehicle', 'military', 'multi_gunner', 'guntruck', 'tactical', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['4x4', '6x6'] },
        sideGunnerMounts: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: '6x6 Heavy Guntruck', values: { colorway: 'olive_drab', accentColor: '', axleCount: '6x6', sideGunnerMounts: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: '4x4 Recon Scout', values: { colorway: 'desert_sand', accentColor: '', axleCount: '4x4', sideGunnerMounts: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: '6x6 Assault Deployed', values: { colorway: 'olive_drab', accentColor: '', axleCount: '6x6', sideGunnerMounts: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops 6x6', values: { colorway: 'urban_slate', accentColor: '#00E5FF', axleCount: '6x6', sideGunnerMounts: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: '4x4 Desert Gunner Open', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', axleCount: '4x4', sideGunnerMounts: true, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_command_apc', 'mobile_radar_trailer', 'armored_ammo_crate', 'heavy_gunner_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'urban_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const axleCount = pick(options.axleCount, ['4x4', '6x6'], '6x6');
    const sideGunnerMounts = options.sideGunnerMounts !== undefined ? Boolean(options.sideGunnerMounts) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, axleCount, sideGunnerMounts, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { body: '#4F5D46', armor: '#3B4535', trim: '#25292E', metal: '#6E7780', brass: '#C89B46', light: '#FF9E2C', decalBg: '#2E3629' },
        desert_sand: { body: '#C9B28A', armor: '#9E8864', trim: '#2B2825', metal: '#787E86', brass: '#D4A24C', light: '#FF9E2C', decalBg: '#6B5C42' },
        urban_slate: { body: '#4A5462', armor: '#313842', trim: '#1D2128', metal: '#8894A2', brass: '#B6C0CC', light: '#00E5FF', decalBg: '#232830' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);
    const is6x6 = axleCount === '6x6';
    const baseLen = is6x6 ? 4.56 : 4.04;

    const L = strictLayout({
        S,
        is6x6: is6x6 ? 1 : 0,
        length: baseLen * S,
        halfL: baseLen * 0.5 * S,
        width: 2.04 * S,
        halfW: 1.02 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.02 * S,
        roofY: 1.72 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        trackHalfW: 0.88 * S,
        frontAxleZ: (is6x6 ? 1.54 : 1.34) * S,
        midAxleZ: -0.56 * S,
        rearAxleZ: (is6x6 ? -1.56 : -1.24) * S,
        doorFrontZ: (is6x6 ? 0.90 : 0.76) * S,
        doorRearZ: (is6x6 ? 0.02 : -0.10) * S,
        doorBotY: 0.44 * S,
        cabRearBotZ: (is6x6 ? -0.06 : -0.18) * S,
        cabRearTopZ: (is6x6 ? -0.02 : -0.14) * S,
        deckWallTopY: 1.28 * S,
        turretZ: (is6x6 ? -1.04 : -0.96) * S,
        sideGunZ: (is6x6 ? -0.46 : -0.44) * S,
        seatZ: (is6x6 ? 0.36 : 0.24) * S
    });

    const matBody = makeMat('mat_mgv_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.40, roleProfile.roughnessLadder.armorOrPaint), metalness: 0.12,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_mgv_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.56, metalness: 0.16, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mgv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_mgv_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGunmetal = makeMat('mat_mgv_gunmetal', 'metal_hardware', {
        color: '#343A42', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_mgv_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_mgv_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_mgv_rim', 'metal_hardware', {
        color: pal.armor, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.74, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_mgv_rotor', 'metal_hardware', {
        color: '#6C737E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_mgv_caliper', 'primary_surface', {
        color: pal.brass, roughness: 0.30, metalness: 0.30, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_mgv_glass', 'glass_clear', {
        color: '#7EC4DF', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.56,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_mgv_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_mgv_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matOptic = makeMat('mat_mgv_optic', 'emissive_core', {
        color: '#00E5FF', roughness: 0.10, metalness: 0.10,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.40 : 0.32,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.32, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_mgv_decal_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.strokeStyle = '#E6E2D6';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 28, w - 48, h - 56);
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(64, h * 0.5);
        ctx.lineTo(104, 56);
        ctx.lineTo(126, 56);
        ctx.lineTo(86, h * 0.5);
        ctx.lineTo(126, h - 56);
        ctx.lineTo(104, h - 56);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F2EFE6';
        ctx.font = 'bold 76px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MGV-04', 150, h * 0.44, w - 190);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillStyle = pal.brass;
        ctx.fillText('MULTI-GUNNER', 152, h * 0.74, w - 190);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.06, transparent: true });

    const matRoofDecal = makeCanvasDecal('mat_mgv_decal_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EFECE2';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#EFECE2';
        ctx.font = 'bold 92px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.5, w - 64);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_mgv_body) matByName.mat_mgv_body.color.set(p.body);
        if (matByName.mat_mgv_armor) matByName.mat_mgv_armor.color.set(p.armor);
        if (matByName.mat_mgv_rim) matByName.mat_mgv_rim.color.set(p.armor);
        if (matByName.mat_mgv_brass) matByName.mat_mgv_brass.color.set(p.brass);
        if (matByName.mat_mgv_caliper) matByName.mat_mgv_caliper.color.set(p.brass);
        if (matByName.mat_mgv_light) {
            matByName.mat_mgv_light.color.set(lx);
            setDayEmissive(matByName.mat_mgv_light, lx, 0.28);
            setNightEmissive(matByName.mat_mgv_light, lx, 1.55);
        }
        if (matByName.mat_mgv_optic) {
            const ox = rHex(applied.accentColor, '#00E5FF');
            matByName.mat_mgv_optic.color.set(ox);
            setDayEmissive(matByName.mat_mgv_optic, ox, 0.32);
            setNightEmissive(matByName.mat_mgv_optic, ox, 1.40);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const axlesSpec = is6x6
        ? [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ]
        : [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.10 * S, trunkSlopeDrop: 0.02 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: axlesSpec
    });
    const chassisMesh = markNamedPart(makeMesh('mgv_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    // Front armored bumper, bullbar, skidplate & recessed radiator grille
    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.22 * S, 0.28 * S, 0.022 * S, 2, 2.5)), matArmor);
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.halfL + 0.06 * S);
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.06 * S, 0.36 * S, 0.012 * S, 2, 2.5)), matMetal);
    skidPlate.rotation.x = -0.34;
    skidPlate.position.set(0, L.groundClearance + 0.02 * S, L.halfL - 0.02 * S);
    const grille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.56, 0.28 * S, 0.09 * S, 0.028 * S, 0.048 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.44 * S, L.halfL - 0.01 * S);
    chassisPivot.add(frontBumper, skidPlate, grille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = makeMesh(`bullbar_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.42 * S, 0.10 * S, 0.014 * S, 2, 2.5)), matTrim);
        post.position.set(sgn * 0.44 * S, L.groundClearance + 0.40 * S, L.halfL + 0.12 * S);
        const hook = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.06 * S, 0.09 * S, 0.10 * S, 0.014 * S, 2, 2.4), matMetal);
        hook.position.set(sgn * 0.56 * S, L.groundClearance + 0.16 * S, L.halfL + 0.20 * S);
        chassisPivot.add(post, hook);
    }
    makeStrutBetween('bullbar_top_rail', [-0.46 * S, L.groundClearance + 0.56 * S, L.halfL + 0.12 * S], [0.46 * S, L.groundClearance + 0.56 * S, L.halfL + 0.12 * S], 0.032 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('bullbar_mid_rail', [-0.46 * S, L.groundClearance + 0.36 * S, L.halfL + 0.12 * S], [0.46 * S, L.groundClearance + 0.36 * S, L.halfL + 0.12 * S], 0.026 * S, matTrim, { parent: chassisPivot });

    // Armored hood louver & side bolted armor skirts + running boards
    const hoodVent = makeMesh('hood_armored_vent', makeRecessedPanel(0.76 * S, 0.05 * S, 0.44 * S, 0.03 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }), matArmor);
    hoodVent.position.set(0, L.beltlineY - 0.06 * S, L.frontAxleZ - 0.10 * S);
    chassisPivot.add(hoodVent);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const step = makeMesh(`side_step_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.06 * S, L.doorFrontZ - L.doorRearZ + 0.10 * S, 0.012 * S, 2, 2.5)), matTrim);
        step.position.set(sgn * (L.halfW + 0.04 * S), L.groundClearance + 0.08 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(step);

        // Headlights & taillights with armored brush guards
        const hlY = L.beltlineY - 0.26 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.halfL - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.095 * S, 0.026 * S, 0.010 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY, L.halfL + 0.016 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.beltlineY - 0.14 * S, -L.halfL + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.078 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.beltlineY - 0.14 * S, -L.halfL - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // Rear bumper & dual armored exhaust stacks
    const rearBumper = makeMesh('rear_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.0, 0.18 * S, 0.20 * S, 0.018 * S, 2, 2.5)), matArmor);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.halfL - 0.03 * S);
    chassisPivot.add(rearBumper);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.04 * S], [0.048 * S, 0.20 * S], [0.038 * S, 0.20 * S], [0, 0.20 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matGunmetal);
        pipe.position.set(sgn * 0.62 * S, L.groundClearance + 0.12 * S, -L.halfL - 0.11 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // Forward Armored Crew Cab Greenhouse, Openable Doors, Mirrors & LHD Interior
    const gh = buildVehicleGreenhouse('mgv_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.39,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.28 * S,
        rearBotZ: L.cabRearBotZ, rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });

        const sgn = side === 'l' ? 1 : -1;
        mountSurfaceDecal(`door_unit_decal_${side}`, door.outerPanel, matUnitDecal, [0.56 * S, 0.26 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: L.seatZ, hudColor: lightHex
    }, { trim: matTrim });

    // Roof tactical number decal on left roof panel (clear of right-side commander cupola)
    mountSurfaceDecal('roof_id_decal', gh.roofMesh, matRoofDecal, [0.42 * S, 0.42 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.32 * S, 0.02 * S]
    });

    // Asymmetric Right-Side (-X) Commander Roof Cupola + Hinged Hatch
    const rCupola = 0.24 * S;
    const cupolaRingGeo = makeLatheProfile([
        [0, 0], [rCupola + 0.03 * S, 0], [rCupola + 0.02 * S, 0.07 * S],
        [rCupola, 0.09 * S], [rCupola - 0.04 * S, 0.09 * S], [rCupola - 0.04 * S, 0.04 * S], [0, 0.04 * S]
    ], 16);
    const cupolaBase = makeMesh('roof_cupola_ring', cupolaRingGeo, matArmor);
    cupolaBase.position.set(-0.34 * S, L.roofY - 0.01 * S, (L.doorFrontZ + L.cabRearBotZ) * 0.5 - 0.08 * S);
    chassisPivot.add(cupolaBase);
    cupolaRingGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('cupola_hatch_pivot', chassisPivot, [
        -0.34 * S, L.roofY + 0.08 * S, (L.doorFrontZ + L.cabRearBotZ) * 0.5 - 0.08 * S - rCupola
    ], { role: 'hatch_hinge', axes: ['x'], limitsDeg: { x: [-95, 0] } }));
    const hatchHost = makeOffsetGroup(hatchPivot, 'cupola_hatch_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const hatchLidGeo = makeLatheProfile([[0, 0], [rCupola * 0.94, 0], [rCupola * 0.88, 0.045 * S], [0, 0.055 * S]], 14);
    const hatchLid = makeMesh('cupola_hatch_lid', hatchLidGeo, matBody);
    hatchLid.position.set(0, -0.01 * S, rCupola);
    const hatchHandle = makeMesh('cupola_hatch_handle', makeRoundedBox(0.14 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.4), matMetal);
    hatchHandle.position.set(0, 0.055 * S, rCupola + 0.12 * S);
    hatchHost.add(hatchLid, hatchHandle);
    hatchLidGeo.dispose();

    // Rear Armored Fighting Deck Side Bulwarks & Articulated Rear Crew Ramp
    const deckLen = Math.max(1.2 * S, Math.abs(L.cabRearBotZ - (-L.halfL + 0.06 * S)));
    const deckCenterZ = (L.cabRearBotZ + (-L.halfL + 0.06 * S)) * 0.5;
    const deckFloor = makeMesh('rear_gun_deck_floor', makeRoundedBox(L.width * 0.88, 0.06 * S, deckLen, 0.012 * S, 2, 2.5), matTrim);
    deckFloor.position.set(0, L.beltlineY - 0.02 * S, deckCenterZ);
    chassisPivot.add(deckFloor);

    const wallH = L.deckWallTopY - L.beltlineY;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bulwark = makeMesh(`rear_bulwark_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, wallH + 0.06 * S, deckLen - 0.04 * S, 0.018 * S, 2, 2.5)), matArmor);
        bulwark.position.set(sgn * (L.halfW - 0.09 * S), L.beltlineY + wallH * 0.5, deckCenterZ);
        const railCap = makeMesh(`rear_bulwark_rail_${tag}`, makeRoundedBox(0.14 * S, 0.045 * S, deckLen - 0.02 * S, 0.010 * S, 2, 2.4), matTrim);
        railCap.position.set(sgn * (L.halfW - 0.09 * S), L.deckWallTopY + 0.02 * S, deckCenterZ);
        chassisPivot.add(bulwark, railCap);
    }

    const rampPivot = markNamedPart(mountPivotAtLocal('rear_ramp_pivot', chassisPivot, [0, L.beltlineY - 0.02 * S, -L.halfL + 0.04 * S], {
        role: 'tailgate_hinge', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const rampHost = makeOffsetGroup(rampPivot, 'rear_ramp_offset', { rot: [-openAmount * 1.25, 0, 0] });
    const rampGate = makeMesh('rear_armored_tailgate', makeRecessedPanel(L.width * 0.78, wallH + 0.06 * S, 0.09 * S, 0.032 * S, 0.032 * S, 0.008 * S), matBody);
    rampGate.rotation.y = Math.PI;
    rampGate.position.set(0, (wallH + 0.06 * S) * 0.5, 0);
    rampHost.add(rampGate);

    // Hero Asymmetry: Rear-Right Spare Jerrycan Rack & Rear-Left Tactical Whip Antenna
    const jerryCan = makeMesh('spare_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.34 * S, 0.24 * S, 0.024 * S, 2, 2.4)), matArmor);
    jerryCan.position.set(-L.halfW - 0.06 * S, L.beltlineY + 0.10 * S, -L.halfL + 0.32 * S);
    const jerryStrap = makeMesh('spare_jerrycan_strap', makeRoundedBox(0.18 * S, 0.04 * S, 0.26 * S, 0.006 * S, 1, 2.4), matTrim);
    jerryStrap.position.set(-L.halfW - 0.06 * S, L.beltlineY + 0.12 * S, -L.halfL + 0.32 * S);
    chassisPivot.add(jerryCan, jerryStrap);

    const antBase = makeMesh('comms_antenna_base', makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.012 * S, 1, 2.4), matTrim);
    antBase.position.set(L.halfW - 0.08 * S, L.deckWallTopY + 0.05 * S, -L.halfL + 0.16 * S);
    const antWhipGeo = makeTaperedTube([
        [L.halfW - 0.08 * S, L.deckWallTopY + 0.08 * S, -L.halfL + 0.16 * S],
        [L.halfW - 0.06 * S, L.deckWallTopY + 0.42 * S, -L.halfL + 0.08 * S],
        [L.halfW - 0.02 * S, L.deckWallTopY + 0.72 * S, -L.halfL - 0.06 * S]
    ], [0.016 * S, 0.010 * S, 0.005 * S], 8, 6);
    const antWhip = makeMesh('comms_antenna_whip', antWhipGeo, matGunmetal);
    chassisPivot.add(antBase, antWhip);
    antWhipGeo.dispose();

    // STATION 1: Main Elevated Dual-Autocannon Turret (Self-Shot Safe above Cab Roof)
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S, baseY: L.beltlineY + 0.01 * S, turretZ: L.turretZ,
        cockpitRoofY: L.roofY, driverSeatTopY: L.roofY - 0.14 * S, driverSeatZ: L.seatZ,
        barrelOffsetZ: 0.14 * S, recoilStroke: 0.18 * S, cradleHalfW: 0.24 * S, maxDepressDeg: 10
    }, { frame: matArmor, trim: matTrim, armor: matBody });

    const recvW = turret.cradleInnerHalfW * 1.84;
    const receiver = makeMesh('main_turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(recvW, 0.26 * S, 0.62 * S, 0.024 * S, 2, 2.5)), matGunmetal);
    receiver.position.set(0, 0.02 * S, 0.04 * S);
    turret.barrelPitch.add(receiver);

    // Armored gun mantlet shield on barrelPitch
    const shieldPts = [[-0.36 * S, -0.14 * S], [0.36 * S, -0.14 * S], [0.28 * S, 0.24 * S], [-0.28 * S, 0.24 * S]];
    const gunShieldGeo = makeBeveledExtrude(shieldPts, 0.045 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const gunShield = makeMesh('main_turret_shield', gunShieldGeo, matBody);
    gunShield.position.set(0, 0.06 * S, 0.34 * S);
    turret.barrelPitch.add(gunShield);
    gunShieldGeo.dispose();

    // Top optical fire-control sight pod
    const opticHousing = makeMesh('turret_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.13 * S, 0.26 * S, 0.016 * S, 2, 2.4)), matArmor);
    opticHousing.position.set(0, 0.20 * S, 0.02 * S);
    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.12 * S, 0.06 * S, 0.024 * S, 0.008 * S, 1, 2.6), matOptic, false);
    opticLens.position.set(0, 0.20 * S, 0.15 * S);
    turret.barrelPitch.add(opticHousing, opticLens);

    // Closed side ammo drum on +X side (watertight lathe caps, +Y -> +X via rot.z = -PI/2)
    const rDrum = 0.13 * S;
    const drumGeo = makeLatheProfile([
        [0, 0], [rDrum, 0], [rDrum, 0.14 * S], [rDrum * 0.85, 0.16 * S], [0, 0.16 * S]
    ], 14);
    const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matBrass);
    ammoDrum.rotation.z = -Math.PI * 0.5;
    ammoDrum.position.set(recvW * 0.5 - 0.01 * S, 0.0 * S, -0.02 * S);
    turret.barrelPitch.add(ammoDrum);
    drumGeo.dispose();

    // Twin recoiling heavy autocannon barrels + muzzle brakes on recoilPivot
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.042 * S, 0.24 * S], [0.032 * S, 0.26 * S],
        [0.028 * S, 0.96 * S], [0.040 * S, 0.98 * S], [0.040 * S, 1.12 * S], [0.022 * S, 1.12 * S], [0, 1.10 * S]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barrel = makeMesh(`main_barrel_${tag}`, barrelGeo, matGunmetal);
        barrel.position.set(sgn * 0.095 * S, 0.03 * S, 0.22 * S);
        const brake = makeMesh(`main_muzzle_brake_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.15 * S, 0.012 * S, 1, 2.4)), matMetal);
        brake.position.set(sgn * 0.095 * S, 0.03 * S, 1.28 * S);
        turret.recoilPivot.add(barrel, brake);
    }
    barrelGeo.dispose();

    // STATIONS 2 & 3: Twin Side-Pintle Heavy Machine Gunner Mounts (toggleable structure knob)
    if (sideGunnerMounts) {
        const sideBarrelGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.026 * S, 0.16 * S], [0.020 * S, 0.18 * S],
            [0.018 * S, 0.62 * S], [0.026 * S, 0.64 * S], [0.026 * S, 0.72 * S], [0, 0.70 * S]
        ], 10);
        sideBarrelGeo.rotateX(Math.PI * 0.5);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const postX = sgn * (L.halfW - 0.09 * S);
            const postTopY = L.deckWallTopY + 0.24 * S;

            makeStrutBetween(`pintle_post_${side}`, [postX, L.deckWallTopY - 0.04 * S, L.sideGunZ], [postX, postTopY, L.sideGunZ], 0.030 * S, matMetal, { parent: chassisPivot });

            const gPivot = markNamedPart(mountPivotAtLocal(`gunner_${side}_pivot`, chassisPivot, [postX, postTopY, L.sideGunZ], {
                role: 'side_turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-55, 55] }
            }));
            const gHost = makeOffsetGroup(gPivot, `gunner_${side}_offset`, { rot: [0, sgn * 1.22, 0] });

            const yoke = makeMesh(`side_gun_yoke_${side}`, makeRoundedBox(0.09 * S, 0.08 * S, 0.09 * S, 0.012 * S, 1, 2.4), matMetal);
            yoke.position.set(0, 0.02 * S, 0);
            const gunBody = makeMesh(`side_gun_receiver_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.36 * S, 0.016 * S, 2, 2.5)), matGunmetal);
            gunBody.position.set(0, 0.08 * S, 0.04 * S);
            const shield = makeMesh(`side_gun_shield_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.032 * S, 0.010 * S, 1, 2.4)), matArmor);
            shield.position.set(0, 0.11 * S, 0.24 * S);
            const ammoBox = makeMesh(`side_gun_ammobox_${side}`, makeRoundedBox(0.09 * S, 0.12 * S, 0.16 * S, 0.012 * S, 1, 2.4), matBrass);
            ammoBox.position.set(sgn * 0.095 * S, 0.06 * S, 0.04 * S);
            const barrel = makeMesh(`side_gun_barrel_${side}`, sideBarrelGeo, matGunmetal);
            barrel.position.set(0, 0.09 * S, 0.20 * S);
            const gripBar = makeMesh(`side_gun_grip_${side}`, makeRoundedBox(0.13 * S, 0.09 * S, 0.032 * S, 0.008 * S, 1, 2.4), matTrim);
            gripBar.position.set(0, 0.08 * S, -0.16 * S);

            gHost.add(yoke, gunBody, shield, ammoBox, barrel, gripBar);
        }
        sideBarrelGeo.dispose();
    }

    // Wheels, Axles, Fender Flares & Steering Hierarchy
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleConfigs = is6x6
        ? [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    for (const [axleTag, zPos, canSteer] of axleConfigs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.054 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matArmor);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Strongly-bound Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.38 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.03 * S, 1.38 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('gunner_seat_1', chassisPivot, [0, L.beltlineY + 0.02 * S, L.turretZ - 0.36 * S], [0, 0, 0], { accepts: ['character_rider'] });
    if (sideGunnerMounts) {
        addSocket('gunner_seat_2', chassisPivot, [0.46 * S, L.beltlineY + 0.02 * S, L.sideGunZ], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
        addSocket('gunner_seat_3', chassisPivot, [-0.46 * S, L.beltlineY + 0.02 * S, L.sideGunZ], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    } else {
        addSocket('pintle_mount', chassisPivot, [-0.34 * S, L.roofY + 0.10 * S, (L.doorFrontZ + L.cabRearBotZ) * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });
    }

    addAutoCollider(chassisPivot, { name: 'col_mgv_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turret.turretYaw, { name: 'col_mgv_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}