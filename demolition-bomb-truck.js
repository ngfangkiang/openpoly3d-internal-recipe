// Asset: demolition_bomb_truck | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero Armored Demolition Truck
// Features: Openable cab doors & rear tailgate, demolition payload cradle, wedge ram kit, 512px liveries

export const meta = {
    id: 'demolition_bomb_truck',
    name: 'Demolition Bomb Truck',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_doors', 'openable_tailgate'],
    sceneTags: ['vehicle', 'truck', 'military', 'demolition', 'ordnance', 'armored', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'desert_demolition',
            options: ['desert_demolition', 'olive_ordnance', 'hazard_industrial']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.45, min: 4.05, max: 4.85, step: 0.2 },
        hasArmorKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Desert Demolition',
            values: {
                colorway: 'desert_demolition',
                accentColor: '',
                chassisLength: 4.45,
                hasArmorKit: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Utility Rig',
            values: {
                colorway: 'olive_ordnance',
                accentColor: '',
                chassisLength: 4.05,
                hasArmorKit: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.9
            }
        },
        grand_max: {
            label: 'Heavy Hazard Open',
            values: {
                colorway: 'hazard_industrial',
                accentColor: '',
                chassisLength: 4.85,
                hasArmorKit: true,
                openAmount: 0.8,
                nightMode: false,
                scale: 1.1
            }
        },
        night_or_state: {
            label: 'Night Ops Convoy',
            values: {
                colorway: 'olive_ordnance',
                accentColor: '#FF9E2C',
                chassisLength: 4.65,
                hasArmorKit: true,
                openAmount: 0.0,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Stripped Striker Open',
            values: {
                colorway: 'hazard_industrial',
                accentColor: '#00E5FF',
                chassisLength: 4.25,
                hasArmorKit: false,
                openAmount: 0.6,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'armored_field_bunker',
        'tactical_supply_crate',
        'heavy_demolition_barricade',
        'ordnance_disposal_robot'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_demolition', 'olive_ordnance', 'hazard_industrial'], 'desert_demolition');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.05, 4.85, 4.45);
    const hasArmorKit = options.hasArmorKit !== undefined ? Boolean(options.hasArmorKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasArmorKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        desert_demolition: {
            body: '#C69F6B',
            armor: '#4A463F',
            payload: '#C93B4B',
            hazard: '#F2B705',
            rim: '#7A7D82',
            caliper: '#D9483B',
            light: '#FF9E2C'
        },
        olive_ordnance: {
            body: '#556649',
            armor: '#323834',
            payload: '#A8383B',
            hazard: '#E5A924',
            rim: '#6F776E',
            caliper: '#FF9E2C',
            light: '#FFE08A'
        },
        hazard_industrial: {
            body: '#D99B26',
            armor: '#2A2F36',
            payload: '#C93B4B',
            hazard: '#F4C430',
            rim: '#8C95A0',
            caliper: '#E63946',
            light: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_demolition;
    const lightHex = resolveHex(accentColor, pal.light);

    const length = chassisLength * S;
    const halfL = length * 0.5;
    const width = 2.04 * S;
    const halfW = width * 0.5;
    const rWheel = 0.44 * S;
    const frontAxleZ = length * 0.305;
    const rearAxleZ = -length * 0.305;
    const doorFrontZ = frontAxleZ - rWheel - 0.14 * S;
    const doorRearZ = doorFrontZ - 0.96 * S;
    const bedFrontZ = doorRearZ - 0.14 * S;
    const bedRearZ = -halfL + 0.08 * S;
    const bedLen = bedFrontZ - bedRearZ;
    const bedCenterZ = (bedFrontZ + bedRearZ) * 0.5;

    const L = strictLayout({
        S,
        length,
        halfL,
        width,
        halfW,
        groundClearance: 0.28 * S,
        beltlineY: 1.04 * S,
        roofY: 1.82 * S,
        rWheel,
        tireW: 0.34 * S,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: 0.88 * S,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.44 * S,
        bedFrontZ,
        bedRearZ,
        bedLen,
        bedCenterZ,
        bedFloorY: 1.02 * S,
        bedWallH: 0.46 * S,
        bedInnerHalfW: 0.86 * S,
        rCanister: 0.36 * S,
        canisterLen: Math.min(bedLen * 0.72, 1.52 * S),
        rBarrel: 0.16 * S,
        rExhaust: 0.045 * S
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.56,
        metalness: 0.14,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_truck_armor', 'secondary_trim', {
        color: pal.armor,
        roughness: 0.68,
        metalness: 0.24,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: '#252A32',
        roughness: 0.80,
        metalness: 0.08,
        microKind: 'carbon_weave'
    });
    const matPayload = makeMat('mat_payload_shell', 'primary_surface', {
        color: pal.payload,
        roughness: 0.44,
        metalness: 0.26,
        hdrClearcoat: 0.35
    });
    const matHazard = makeMat('mat_hazard_band', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.48,
        metalness: 0.08
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: '#9AA4B0',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_truck_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#D4DEE8',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2228',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6A727E',
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.28,
        metalness: 0.20,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#7FB7D4',
        roughness: 0.09,
        metalness: 0.14,
        transparent: true,
        opacity: 0.54,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLight = makeMat('mat_truck_light', 'emissive_core', {
        color: lightHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });
    const matCore = makeMat('mat_payload_core', 'emissive_core', {
        color: '#FF5722',
        roughness: 0.14,
        metalness: 0.08,
        emissive: '#FF5722',
        emissiveIntensity: nightMode ? 1.6 : 0.42,
        dayEmissive: '#FF5722',
        dayEmissiveIntensity: 0.42,
        nightEmissive: '#FF5722',
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matSideDecal = makeCanvasDecal('mat_side_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(16, h - 52, w - 32, 34);
        ctx.fillStyle = '#1E2228';
        for (let x = 16; x < w - 32; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, h - 52);
            ctx.lineTo(x + 22, h - 52);
            ctx.lineTo(x + 6, h - 18);
            ctx.lineTo(x - 16, h - 18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1F242B';
        ctx.fillRect(16, 22, 118, 118);
        ctx.strokeStyle = '#F2B705';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 30, 102, 102);
        ctx.fillStyle = '#F2B705';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('09', 75, 84, 92);

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('DEMO UNIT', 152, 68, w - 172);
        ctx.fillStyle = '#F2B705';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('HEAVY ORDNANCE', 152, 118, w - 172);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.04, transparent: true });

    const matRoofDecal = makeCanvasDecal('mat_roof_id_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 112px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('D-09', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.04, transparent: true });

    const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FF3B30';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -0.5, 0.75);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.62, cy - rad * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#F2B705';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + rad * 0.52, rad);
    }, { width: 256, height: 256, roughness: 0.22, metalness: 0.12, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_demolition;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_armor) matByName.mat_truck_armor.color.set(p.armor);
        if (matByName.mat_payload_shell) matByName.mat_payload_shell.color.set(p.payload);
        if (matByName.mat_hazard_band) matByName.mat_hazard_band.color.set(p.hazard);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_light) {
            matByName.mat_truck_light.color.set(lx);
            setDayEmissive(matByName.mat_truck_light, lx, 0.32);
            setNightEmissive(matByName.mat_truck_light, lx, 1.55);
        }
        if (matByName.mat_payload_core) {
            const cx = rHex(applied.accentColor, '#FF5722');
            matByName.mat_payload_core.color.set(cx);
            setDayEmissive(matByName.mat_payload_core, cx, 0.42);
            setNightEmissive(matByName.mat_payload_core, cx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S,
        trunkSlopeDrop: 0.01 * S,
        hoodLength: L.halfL - L.doorFrontZ,
        trunkLength: L.bedLen,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const skidPlate = makeMesh(
        'front_skid_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.10 * S, 0.34 * S, 0.018 * S, 2, 2.5)),
        matArmor
    );
    skidPlate.position.set(0, L.groundClearance + 0.05 * S, L.halfL - 0.14 * S);
    const frontGrille = markNamedPart(makeMesh(
        'front_armored_grille',
        makeRecessedPanel(L.width * 0.56, 0.34 * S, 0.10 * S, 0.032 * S, 0.052 * S, 0.01 * S),
        matArmor
    ));
    frontGrille.position.set(0, L.groundClearance + 0.38 * S, L.halfL - 0.01 * S);
    const hoodBulge = makeMesh(
        'hood_power_bulge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.44, 0.10 * S, (L.halfL - L.doorFrontZ) * 0.72, 0.024 * S, 2, 2.5)),
        matBody
    );
    hoodBulge.position.set(0, L.beltlineY + 0.02 * S, (L.halfL + L.doorFrontZ) * 0.5 - 0.04 * S);
    const hoodVent = makeMesh(
        'hood_intake_vent',
        makeRecessedPanel(L.width * 0.32, 0.05 * S, 0.24 * S, 0.018 * S, 0.026 * S, 0.006 * S, { upAxis: '+y' }),
        matTrim
    );
    hoodVent.position.set(0, L.beltlineY + 0.072 * S, L.doorFrontZ + 0.32 * S);
    const rearBumper = makeMesh(
        'rear_heavy_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.20 * S, 0.22 * S, 0.022 * S, 2, 2.4)),
        matArmor
    );
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.halfL - 0.02 * S);
    chassisPivot.add(skidPlate, frontGrille, hoodBulge, hoodVent, rearBumper);

    for (let i = -2; i <= 2; i++) {
        const slat = makeMesh(`grille_slat_${i + 2}`, makeRoundedBox(0.038 * S, 0.25 * S, 0.04 * S, 0.008 * S, 1, 2.6), matSteel);
        slat.position.set(i * 0.18 * S, L.groundClearance + 0.38 * S, L.halfL + 0.015 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stepBar = makeMesh(
            `side_step_bar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.07 * S, L.doorFrontZ - L.doorRearZ + 0.08 * S, 0.016 * S, 2, 2.5)),
            matArmor
        );
        stepBar.position.set(sgn * (L.halfW + 0.055 * S), L.groundClearance + 0.06 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepBar);

        const hlY = L.beltlineY - 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.17 * S, 0.09 * S, 0.024 * S, 0.042 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.halfL - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.03 * S, 0.01 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY, L.halfL + 0.022 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.034 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.beltlineY - 0.22 * S, -L.halfL + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.08 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.beltlineY - 0.22 * S, -L.halfL - 0.018 * S);

        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const gh = buildVehicleGreenhouse('truck_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.41,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.26 * S,
        rearBotZ: L.doorRearZ - 0.08 * S,
        rearTopZ: L.doorRearZ - 0.02 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const sunVisor = makeMesh(
        'cab_sun_visor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.055 * S, 0.20 * S, 0.012 * S, 2, 2.5)),
        matArmor
    );
    sunVisor.position.set(0, L.roofY - 0.01 * S, L.doorFrontZ - 0.20 * S);
    sunVisor.rotation.x = 0.22;
    chassisPivot.add(sunVisor);

    mountSurfaceDecal('roof_unit_decal', gh.roofMesh, matRoofDecal, [0.72 * S, 0.36 * S], {
        face: '+y',
        offsetUV: [0, 0.14 * S],
        surfaceOffset: 0.0045
    });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.halfW,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S,
        hudColor: lightHex
    }, { trim: matTrim });

    const bedDeck = markNamedPart(makeMesh(
        'cargo_bed_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.09 * S, L.bedLen, 0.014 * S, 2, 2.6)),
        matArmor
    ));
    bedDeck.position.set(0, L.bedFloorY, L.bedCenterZ);
    const bedBulkhead = makeMesh(
        'cargo_bed_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, L.bedWallH + 0.16 * S, 0.10 * S, 0.016 * S, 2, 2.5)),
        matArmor
    );
    bedBulkhead.position.set(0, L.bedFloorY + (L.bedWallH + 0.16 * S) * 0.5, L.bedFrontZ - 0.05 * S);
    chassisPivot.add(bedDeck, bedBulkhead);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = markNamedPart(makeMesh(
            `cargo_bed_wall_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.bedWallH, L.bedLen, 0.018 * S, 2, 2.5)),
            matBody
        ));
        wall.position.set(sgn * (L.halfW - 0.065 * S), L.bedFloorY + L.bedWallH * 0.5, L.bedCenterZ);
        chassisPivot.add(wall);

        const railCap = makeMesh(
            `bed_rail_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.05 * S, L.bedLen + 0.02 * S, 0.012 * S, 2, 2.5)),
            matArmor
        );
        railCap.position.set(sgn * (L.halfW - 0.065 * S), L.bedFloorY + L.bedWallH + 0.02 * S, L.bedCenterZ);
        chassisPivot.add(railCap);

        mountSurfaceDecal(`bed_stencil_${tag}`, wall, matSideDecal, [Math.min(L.bedLen * 0.72, 1.18 * S), L.bedWallH * 0.78], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.0045
        });
    }

    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY + 0.03 * S, L.bedRearZ + 0.04 * S], {
        role: 'tailgate_hinge',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] }
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const tailgatePanel = makeMesh(
        'rear_tailgate_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, L.bedWallH - 0.02 * S, 0.09 * S, 0.016 * S, 2, 2.5)),
        matBody
    );
    tailgatePanel.position.set(0, (L.bedWallH - 0.02 * S) * 0.5, 0);
    const tailgateHazard = makeMesh(
        'tailgate_hazard_bar',
        makeRoundedBox(L.width * 0.74, 0.11 * S, 0.03 * S, 0.008 * S, 1, 2.6),
        matHazard
    );
    tailgateHazard.position.set(0, L.bedWallH * 0.52, -0.042 * S);
    const tailgateLatch = makeMesh(
        'tailgate_latch_handle',
        makeRoundedBox(0.22 * S, 0.06 * S, 0.045 * S, 0.01 * S, 1, 2.6),
        matSteel
    );
    tailgateLatch.position.set(0, L.bedWallH - 0.09 * S, -0.045 * S);
    tailgateHost.add(tailgatePanel, tailgateHazard, tailgateLatch);

    const cradleShape = [
        [-0.50 * S, 0],
        [0.50 * S, 0],
        [0.48 * S, 0.28 * S],
        [0.34 * S, 0.28 * S],
        [0.24 * S, 0.12 * S],
        [-0.24 * S, 0.12 * S],
        [-0.34 * S, 0.28 * S],
        [-0.48 * S, 0.28 * S]
    ];
    const cradleGeo = makeBeveledExtrude(cradleShape, 0.12 * S, 0.014 * S, { cornerRadius: 0.018 * S });
    for (const [idx, zOff] of [-0.36 * S, 0.36 * S].entries()) {
        const saddle = makeMesh(`payload_cradle_${idx}`, cradleGeo, matArmor);
        saddle.position.set(0, L.bedFloorY + 0.03 * S, L.bedCenterZ + zOff);
        chassisPivot.add(saddle);
    }
    cradleGeo.dispose();

    const cHalf = L.canisterLen * 0.5;
    const canisterPts = [
        [0, -cHalf],
        [L.rCanister * 0.74, -cHalf],
        [L.rCanister * 0.94, -cHalf + 0.10 * S],
        [L.rCanister, -cHalf + 0.22 * S],
        [L.rCanister, cHalf - 0.26 * S],
        [L.rCanister * 0.92, cHalf - 0.12 * S],
        [L.rCanister * 0.58, cHalf - 0.02 * S],
        [0, cHalf + 0.08 * S]
    ];
    const canisterGeo = makeLatheProfile(canisterPts, lodSeg(20, 12));
    canisterGeo.rotateX(Math.PI * 0.5);
    const payloadY = L.bedFloorY + 0.14 * S + L.rCanister;
    const payloadCanister = markNamedPart(makeMesh('demolition_payload_canister', canisterGeo, matPayload));
    payloadCanister.position.set(0, payloadY, L.bedCenterZ);
    chassisPivot.add(payloadCanister);
    canisterGeo.dispose();

    const bandGeo = new THREE.CylinderGeometry(L.rCanister + 0.018 * S, L.rCanister + 0.018 * S, 0.13 * S, lodSeg(18, 12));
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [idx, zOff] of [-0.28 * S, 0.28 * S].entries()) {
        const band = makeMesh(`payload_hazard_band_${idx}`, bandGeo, matHazard);
        band.position.set(0, payloadY, L.bedCenterZ + zOff);
        chassisPivot.add(band);
    }
    bandGeo.dispose();

    const coreRingGeo = new THREE.CylinderGeometry(L.rCanister + 0.022 * S, L.rCanister + 0.022 * S, 0.08 * S, lodSeg(18, 12));
    coreRingGeo.rotateX(Math.PI * 0.5);
    const payloadCoreBand = markNamedPart(makeMesh('payload_status_core', coreRingGeo, matCore, false));
    payloadCoreBand.position.set(0, payloadY, L.bedCenterZ);
    chassisPivot.add(payloadCoreBand);
    coreRingGeo.dispose();

    const rearCapGeo = makeLatheProfile([
        [0, 0],
        [L.rCanister * 0.56, 0],
        [L.rCanister * 0.56, 0.05 * S],
        [0, 0.05 * S]
    ], lodSeg(16, 10));
    rearCapGeo.rotateX(-Math.PI * 0.5);
    const payloadGaugeHousing = makeMesh('payload_rear_gauge_cap', rearCapGeo, matBrass);
    payloadGaugeHousing.position.set(0, payloadY, L.bedCenterZ - cHalf - 0.01 * S);
    chassisPivot.add(payloadGaugeHousing);
    rearCapGeo.dispose();

    mountSurfaceDecal('payload_pressure_gauge', payloadGaugeHousing, matGaugeDecal, [L.rCanister * 0.96, L.rCanister * 0.96], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.005
    });

    const auxBarrelGeo = makeLatheProfile([
        [0, -0.44 * S],
        [L.rBarrel, -0.44 * S],
        [L.rBarrel, 0.44 * S],
        [0, 0.44 * S]
    ], lodSeg(14, 10));
    auxBarrelGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barrel = makeMesh(`aux_charge_drum_${tag}`, auxBarrelGeo, matArmor);
        barrel.position.set(sgn * 0.62 * S, L.bedFloorY + L.rBarrel + 0.03 * S, L.bedCenterZ + 0.06 * S);
        chassisPivot.add(barrel);

        const strap = makeMesh(
            `payload_tie_strap_${tag}`,
            makeRoundedBox(0.06 * S, 0.34 * S, 0.06 * S, 0.01 * S, 1, 2.5),
            matBrass
        );
        strap.position.set(sgn * 0.38 * S, L.bedFloorY + 0.24 * S, L.bedCenterZ);
        strap.rotation.z = sgn * 0.36;
        chassisPivot.add(strap);

        const hoseGeo = makeTaperedTube([
            [sgn * 0.62 * S, L.bedFloorY + L.rBarrel * 2 + 0.02 * S, L.bedCenterZ + 0.26 * S],
            [sgn * 0.46 * S, payloadY + 0.14 * S, L.bedCenterZ + 0.20 * S],
            [sgn * 0.26 * S, payloadY + 0.10 * S, L.bedCenterZ + 0.14 * S]
        ], 0.024 * S, 8, 6);
        chassisPivot.add(makeMesh(`payload_conduit_${tag}`, hoseGeo, matTrim));
        hoseGeo.dispose();
    }
    auxBarrelGeo.dispose();

    const exhaustStackGeo = makeTaperedTube([
        [L.halfW - 0.16 * S, L.bedFloorY - 0.02 * S, L.doorRearZ - 0.09 * S],
        [L.halfW - 0.10 * S, L.roofY - 0.04 * S, L.doorRearZ - 0.09 * S],
        [L.halfW - 0.08 * S, L.roofY + 0.22 * S, L.doorRearZ - 0.16 * S]
    ], [L.rExhaust * 1.15, L.rExhaust, L.rExhaust * 0.92], 10, 8);
    chassisPivot.add(markNamedPart(makeMesh('asymmetric_exhaust_stack', exhaustStackGeo, matChrome)));
    exhaustStackGeo.dispose();

    const heatShield = makeMesh(
        'exhaust_heat_shield',
        makeRoundedBox(0.14 * S, 0.56 * S, 0.14 * S, 0.02 * S, 2, 2.4),
        matArmor
    );
    heatShield.position.set(L.halfW - 0.12 * S, L.beltlineY + 0.38 * S, L.doorRearZ - 0.09 * S);
    chassisPivot.add(heatShield);

    const sideToolbox = markNamedPart(makeMesh(
        'asymmetric_side_toolbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.62 * S, 0.02 * S, 2, 2.5)),
        matHazard
    ));
    sideToolbox.position.set(-L.halfW + 0.04 * S, L.groundClearance + 0.26 * S, L.bedFrontZ - 0.34 * S);
    chassisPivot.add(sideToolbox);

    const antennaGeo = makeTaperedTube([
        [-L.halfW + 0.08 * S, L.bedFloorY + L.bedWallH + 0.02 * S, L.bedRearZ + 0.14 * S],
        [-L.halfW + 0.06 * S, L.roofY + 0.18 * S, L.bedRearZ + 0.04 * S],
        [-L.halfW + 0.05 * S, L.roofY + 0.56 * S, L.bedRearZ - 0.06 * S]
    ], [0.022 * S, 0.012 * S, 0.006 * S], 8, 6);
    chassisPivot.add(makeMesh('comms_whip_antenna', antennaGeo, matTrim));
    antennaGeo.dispose();

    const antennaTip = makeMesh('antenna_beacon_tip', new THREE.SphereGeometry(0.026 * S, 8, 6), matCore, false);
    antennaTip.position.set(-L.halfW + 0.05 * S, L.roofY + 0.56 * S, L.bedRearZ - 0.06 * S);
    chassisPivot.add(antennaTip);

    if (hasArmorKit) {
        const wedgePts = [
            [0, 0],
            [0.42 * S, 0.02 * S],
            [0.32 * S, 0.36 * S],
            [0.10 * S, 0.46 * S],
            [0, 0.46 * S]
        ];
        const ramGeo = makeBeveledExtrude(wedgePts, L.width * 1.04, 0.018 * S, { axis: 'x', cornerRadius: 0.02 * S });
        const frontRam = markNamedPart(makeMesh('front_demolition_ram', ramGeo, matArmor));
        frontRam.position.set(0, L.groundClearance + 0.02 * S, L.halfL - 0.04 * S);
        chassisPivot.add(frontRam);
        ramGeo.dispose();

        const ramStripe = makeMesh(
            'ram_hazard_bumper_plate',
            makeRoundedBox(L.width * 0.72, 0.12 * S, 0.04 * S, 0.01 * S, 1, 2.5),
            matHazard
        );
        ramStripe.position.set(0, L.groundClearance + 0.26 * S, L.halfL + 0.31 * S);
        ramStripe.rotation.x = -0.32;
        chassisPivot.add(ramStripe);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const shackle = makeMesh(
                `front_tow_shackle_${tag}`,
                makeRoundedBox(0.08 * S, 0.11 * S, 0.12 * S, 0.016 * S, 1, 2.5),
                matPayload
            );
            shackle.position.set(sgn * 0.54 * S, L.groundClearance + 0.14 * S, L.halfL + 0.36 * S);
            chassisPivot.add(shackle);

            const cagePostF = makeStrutBetween(
                `cage_post_front_${tag}`,
                [sgn * (L.halfW - 0.065 * S), L.bedFloorY + L.bedWallH, L.bedFrontZ - 0.10 * S],
                [sgn * (L.halfW - 0.14 * S), L.roofY - 0.06 * S, L.bedFrontZ - 0.10 * S],
                0.032 * S,
                matArmor,
                { parent: chassisPivot, embed: 0.02 * S }
            );
            const cagePostR = makeStrutBetween(
                `cage_post_rear_${tag}`,
                [sgn * (L.halfW - 0.065 * S), L.bedFloorY + L.bedWallH, L.bedRearZ + 0.14 * S],
                [sgn * (L.halfW - 0.14 * S), L.roofY - 0.06 * S, L.bedRearZ + 0.14 * S],
                0.032 * S,
                matArmor,
                { parent: chassisPivot, embed: 0.02 * S }
            );
            makeStrutBetween(
                `cage_top_rail_${tag}`,
                [sgn * (L.halfW - 0.14 * S), L.roofY - 0.06 * S, L.bedFrontZ - 0.10 * S],
                [sgn * (L.halfW - 0.14 * S), L.roofY - 0.06 * S, L.bedRearZ + 0.14 * S],
                0.030 * S,
                matArmor,
                { parent: chassisPivot, embed: 0.02 * S }
            );
            chassisPivot.add(cagePostF, cagePostR);
        }

        makeStrutBetween(
            'cage_crossbar_front',
            [-L.halfW + 0.14 * S, L.roofY - 0.06 * S, L.bedFrontZ - 0.10 * S],
            [L.halfW - 0.14 * S, L.roofY - 0.06 * S, L.bedFrontZ - 0.10 * S],
            0.030 * S,
            matArmor,
            { parent: chassisPivot, embed: 0.02 * S }
        );
        makeStrutBetween(
            'cage_crossbar_rear',
            [-L.halfW + 0.14 * S, L.roofY - 0.06 * S, L.bedRearZ + 0.14 * S],
            [L.halfW - 0.14 * S, L.roofY - 0.06 * S, L.bedRearZ + 0.14 * S],
            0.030 * S,
            matArmor,
            { parent: chassisPivot, embed: 0.02 * S }
        );

        const beaconBase = makeMesh(
            'roof_beacon_rack',
            bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.065 * S, 0.24 * S, 0.016 * S, 2, 2.5)),
            matArmor
        );
        beaconBase.position.set(0, L.roofY + 0.04 * S, L.doorFrontZ - 0.42 * S);
        const beaconLens = markNamedPart(makeMesh(
            'roof_hazard_beacon',
            makeRoundedBox(0.84 * S, 0.095 * S, 0.17 * S, 0.022 * S, 2, 2.4),
            matLight,
            false
        ));
        beaconLens.position.set(0, L.roofY + 0.10 * S, L.doorFrontZ - 0.42 * S);
        chassisPivot.add(beaconBase, beaconLens);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.06 * S, 0.045 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(
            `axle_shaft_${axleTag}`,
            [-L.trackHalfW, L.rWheel, zPos],
            [L.trackHalfW, L.rWheel, zPos],
            0.055 * S,
            matArmor,
            { parent: chassisPivot, embed: 0.02 * S }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matArmor);
            flare.position.set(sgn * (L.halfW + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer',
                    axes: ['y'],
                    limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(
                `wheel_${axleTag}${side}_pivot`,
                host,
                canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos],
                { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
            );
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S,
                wheelR: L.rWheel,
                tireW: L.tireW,
                side
            }, {
                tire: matTire,
                rim: matRim,
                rotor: matRotor,
                caliper: matCaliper
            });
        }
    }
    flareGeo.dispose();

    addSocket(
        'driver_seat',
        chassisPivot,
        interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S],
        [0, 0, 0],
        { accepts: ['character_driver'] }
    );
    addSocket(
        'cargo_slot_1',
        chassisPivot,
        [0, payloadY + L.rCanister + 0.04 * S, L.bedCenterZ],
        [0, 0, 0],
        { accepts: ['prop_small', 'pickup'] }
    );
    addSocket(
        'thruster_fx',
        chassisPivot,
        [L.halfW - 0.08 * S, L.roofY + 0.24 * S, L.doorRearZ - 0.16 * S],
        [0, 0, 0],
        { accepts: ['vfx_thruster'] }
    );

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_truck_payload',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, payloadY, L.bedCenterZ],
        halfExtents: [L.bedInnerHalfW, L.rCanister + 0.14 * S, L.canisterLen * 0.52],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}