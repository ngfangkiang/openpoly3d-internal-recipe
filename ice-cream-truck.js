// Asset: ice_cream_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Hero Retro Ice Cream Truck

export const meta = {
    id: 'ice_cream_truck',
    name: 'Ice Cream Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'serving_hatch'],
    sceneTags: ['vehicle', 'truck', 'van', 'ice_cream', 'food_truck', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_pastel', options: ['classic_pastel', 'strawberry_pop', 'mint_retro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        truckLength: { type: 'number', group: 'proportion', default: 4.4, min: 4.0, max: 4.8, step: 0.2 },
        hasRoofCone: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Pastel', values: { colorway: 'classic_pastel', accentColor: '', truckLength: 4.4, hasRoofCone: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Van', values: { colorway: 'mint_retro', accentColor: '', truckLength: 4.0, hasRoofCone: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Strawberry Open', values: { colorway: 'strawberry_pop', accentColor: '', truckLength: 4.8, hasRoofCone: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Neon Scoops', values: { colorway: 'classic_pastel', accentColor: '#FF6EC7', truckLength: 4.4, hasRoofCone: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Mint Cruiser Open', values: { colorway: 'mint_retro', accentColor: '#FF9E2C', truckLength: 4.2, hasRoofCone: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ice_cream_stand_prop', 'city_asphalt_street_6m', 'pastel_patio_umbrella', 'vinyl_ice_cream_vendor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_pastel', 'strawberry_pop', 'mint_retro'], 'classic_pastel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const truckLength = clamp(options.truckLength, 4.0, 4.8, 4.4);
    const hasRoofCone = options.hasRoofCone !== undefined ? Boolean(options.hasRoofCone) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, truckLength, hasRoofCone, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_pastel: {
            body: '#FFF6E5', lowerBand: '#7EC8E3', accent: '#FF6B9D',
            scoopTop: '#FFB3C6', scoopMid: '#FFF1C9', waffle: '#D49A5A',
            trim: '#2D3440', rim: '#E2E9F0', caliper: '#FF6B9D', light: '#FFE49E'
        },
        strawberry_pop: {
            body: '#FFF0F3', lowerBand: '#FF758F', accent: '#FF4D6D',
            scoopTop: '#FF8FA3', scoopMid: '#FFF5D6', waffle: '#C98A4B',
            trim: '#2B2D38', rim: '#F2E8DF', caliper: '#FF4D6D', light: '#FFD6E0'
        },
        mint_retro: {
            body: '#F4FBF7', lowerBand: '#6ED4B2', accent: '#FF9E2C',
            scoopTop: '#8CE6C6', scoopMid: '#FFE8B6', waffle: '#CE9252',
            trim: '#263038', rim: '#DCE8E4', caliper: '#FF9E2C', light: '#FFE6A3'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_pastel;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const lenS = truckLength * S;
    const rWheelVal = 0.38 * S;
    const frontAxleZVal = lenS * 0.33;
    const rearAxleZVal = -lenS * 0.30;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.07 * S;
    const doorRearZVal = doorFrontZVal - 0.84 * S;
    const vanBackZVal = -lenS * 0.5 + 0.04 * S;
    const vanFrontZVal = doorRearZVal + 0.04 * S;
    const vanLenVal = vanFrontZVal - vanBackZVal;

    const L = strictLayout({
        S,
        length: lenS,
        width: 1.98 * S,
        groundClearance: 0.24 * S,
        beltlineY: 0.96 * S,
        doorBotY: 0.38 * S,
        cabRoofY: 1.94 * S,
        vanRoofY: 2.08 * S,
        rWheel: rWheelVal,
        tireW: 0.28 * S,
        frontAxleZ: frontAxleZVal,
        rearAxleZ: rearAxleZVal,
        trackHalfW: 0.86 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        vanBackZ: vanBackZVal,
        vanFrontZ: vanFrontZVal,
        vanLen: vanLenVal,
        vanCenterZ: (vanBackZVal + vanFrontZVal) * 0.5,
        vanW: 1.92 * S,
        vanH: (2.08 - 0.96) * S,
        serveWinW: 1.24 * S,
        serveWinH: 0.64 * S,
        serveWinY: 1.46 * S
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.10, hdrClearcoat: 0.72
    });
    const matBand = makeMat('mat_truck_band', 'cloth_accent', {
        color: pal.lowerBand, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.65
    });
    const matAccent = makeMat('mat_truck_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.34, metalness: 0.08
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#20242C', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matWaffle = makeMat('mat_cone_waffle', 'wood_natural', {
        color: pal.waffle, roughness: 0.72, metalness: 0.02, microKind: 'woven_basket'
    });
    const matScoopTop = makeMat('mat_cone_scoop_top', 'organic_skin', {
        color: pal.scoopTop, roughness: 0.42, metalness: 0.04
    });
    const matScoopMid = makeMat('mat_cone_scoop_mid', 'organic_skin', {
        color: pal.scoopMid, roughness: 0.44, metalness: 0.04
    });
    const matCherry = makeMat('mat_cone_cherry', 'primary_surface', {
        color: '#D92638', roughness: 0.16, metalness: 0.08, hdrClearcoat: 0.85
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matMarkerAmber = makeMat('mat_truck_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.20,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });
    const matNeonMenu = makeMat('mat_truck_neon', 'emissive_core', {
        color: accentHex, roughness: 0.18, metalness: 0.04,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalLivery = makeCanvasDecal('decal_truck_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.lowerBand;
        ctx.fillRect(14, h * 0.62, w - 28, h * 0.28);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        for (let i = 0; i <= 10; i++) {
            const px = 14 + (i / 10) * (w - 28);
            const py = h * 0.62 + (i % 2 === 0 ? -10 : 10);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.lineTo(w - 14, h * 0.68);
        ctx.lineTo(14, h * 0.68);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#2B2D38';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWEET SCOOPS', w * 0.5, h * 0.34, w - 56);

        ctx.fillStyle = accentHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('FRESH GELATO & CONES', w * 0.5, h * 0.77, w - 64);

        for (let i = 0; i < 3; i++) {
            const cx = w * (0.22 + i * 0.28);
            ctx.fillStyle = i === 1 ? '#FFE066' : accentHex;
            ctx.beginPath();
            ctx.arc(cx, h * 0.15, 16, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.04 });

    const decalMenu = makeCanvasDecal('decal_serve_menu', (ctx, w, h) => {
        ctx.fillStyle = '#FFF9EE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ICE CREAM MENU', w * 0.5, 68, w - 48);
        const items = ['VANILLA SWIRL   $3', 'STRAWBERRY POP  $4', 'MINT CHOC CHIP  $4', 'DOUBLE WAFFLE   $5'];
        ctx.fillStyle = '#2D3440';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        items.forEach((line, idx) => {
            ctx.fillText(line, 44, 128 + idx * 36, w - 88);
        });
    }, {
        width: 512, height: 280, roughness: 0.28, metalness: 0.04, transparent: false,
        dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFF2CC', nightEmissiveIntensity: 0.72
    });

    const decalPlate = makeCanvasDecal('decal_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#FFE48F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2D3440';
        ctx.lineWidth = 12;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2D3440';
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SCOOP-01', w * 0.5, h * 0.54, w - 36);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_pastel;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_band) matByName.mat_truck_band.color.set(p.lowerBand);
        if (matByName.mat_truck_accent) matByName.mat_truck_accent.color.set(ax);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_cone_waffle) matByName.mat_cone_waffle.color.set(p.waffle);
        if (matByName.mat_cone_scoop_top) matByName.mat_cone_scoop_top.color.set(p.scoopTop);
        if (matByName.mat_cone_scoop_mid) matByName.mat_cone_scoop_mid.color.set(p.scoopMid);
        if (matByName.mat_truck_headlight) {
            matByName.mat_truck_headlight.color.set(lx);
            setDayEmissive(matByName.mat_truck_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_truck_headlight, lx, 1.55);
        }
        if (matByName.mat_truck_neon) {
            matByName.mat_truck_neon.color.set(ax);
            setDayEmissive(matByName.mat_truck_neon, ax, 0.18);
            setNightEmissive(matByName.mat_truck_neon, ax, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.10 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: Math.max(0.55 * S, L.length * 0.5 - L.doorFrontZ),
        trunkLength: 0.14 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBand));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const cabGh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.cabRoofY,
        cabinHalfW: L.width * 0.465,
        roofHalfW: L.width * 0.43,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.doorRearZ,
        rearTopZ: L.doorRearZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ,
        doorRearTopZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: cabGh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass, accent: matAccent });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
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

    const vanBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vanW, L.vanH, L.vanLen, 0.085 * S, 2, 2.4));
    const vanBody = markNamedPart(makeMesh('van_upper_body', vanBodyGeo, matBody));
    vanBody.position.set(0, L.beltlineY + L.vanH * 0.5 - 0.01 * S, L.vanCenterZ);
    chassisPivot.add(vanBody);
    vanBodyGeo.dispose();

    const roofCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vanW * 0.90, 0.11 * S, L.vanLen * 0.92, 0.045 * S, 2, 2.4));
    const roofCrown = makeMesh('van_roof_crown', roofCrownGeo, matBand);
    roofCrown.position.set(0, L.vanRoofY + 0.035 * S, L.vanCenterZ);
    chassisPivot.add(roofCrown);
    roofCrownGeo.dispose();

    const roofFairing = makeMesh('cab_roof_fairing', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.16 * S, 0.28 * S, 0.04 * S, 2, 2.3)), matBody);
    roofFairing.position.set(0, L.cabRoofY + 0.05 * S, L.doorRearZ + 0.09 * S);
    roofFairing.rotation.x = 0.32;
    chassisPivot.add(roofFairing);

    const cabVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.045 * S, 0.22 * S, 0.015 * S, 2, 2.5)), matAccent);
    cabVisor.position.set(0, L.cabRoofY - 0.04 * S, L.doorFrontZ - 0.14 * S);
    cabVisor.rotation.x = 0.24;
    chassisPivot.add(cabVisor);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beltTrim = makeMesh(`waist_chrome_trim_${tag}`, makeRoundedBox(0.032 * S, 0.052 * S, L.vanLen * 0.96, 0.01 * S, 1, 2.6), matChrome);
        beltTrim.position.set(sgn * (L.vanW * 0.5 + 0.008 * S), L.beltlineY + 0.02 * S, L.vanCenterZ);
        const pastelStripe = makeMesh(`side_accent_stripe_${tag}`, makeRoundedBox(0.024 * S, 0.09 * S, L.vanLen * 0.94, 0.008 * S, 1, 2.6), matAccent);
        pastelStripe.position.set(sgn * (L.vanW * 0.5 + 0.005 * S), L.beltlineY + 0.11 * S, L.vanCenterZ);
        chassisPivot.add(beltTrim, pastelStripe);
    }

    const frontBumper = markNamedPart(makeMesh('front_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.14 * S, 0.18 * S, 0.032 * S, 2, 2.5)), matChrome));
    frontBumper.position.set(0, L.groundClearance + 0.08 * S, L.length * 0.5 + 0.03 * S);
    const frontGrille = markNamedPart(makeMesh('front_retro_grille', makeRecessedPanel(L.width * 0.54, 0.28 * S, 0.08 * S, 0.028 * S, 0.045 * S, 0.010 * S), matTrim));
    frontGrille.position.set(0, L.groundClearance + 0.36 * S, L.length * 0.5 - 0.012 * S);
    chassisPivot.add(frontBumper, frontGrille);

    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(`grille_slat_${i + 2}`, makeRoundedBox(L.width * 0.46, 0.022 * S, 0.025 * S, 0.006 * S, 1, 2.6), matChrome);
        slat.position.set(0, L.groundClearance + (0.36 + i * 0.068) * S, L.length * 0.5 + 0.015 * S);
        chassisPivot.add(slat);
    }

    const rHeadlight = 0.11 * S;
    const hlBezelGeo = makeLatheProfile([[0, 0], [rHeadlight, 0], [rHeadlight, 0.06 * S], [rHeadlight * 0.84, 0.075 * S], [0, 0.075 * S]], 14);
    hlBezelGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = makeLatheProfile([[0, 0], [rHeadlight * 0.78, 0], [rHeadlight * 0.74, 0.028 * S], [0, 0.036 * S]], 12);
    hlLensGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.40 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, hlBezelGeo, matChrome);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 - 0.02 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matHeadlight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 + 0.045 * S);
        const turnSig = makeMesh(`turn_signal_${tag}`, makeRoundedBox(0.14 * S, 0.055 * S, 0.036 * S, 0.012 * S, 1, 2.6), matMarkerAmber, false);
        turnSig.position.set(sgn * 0.68 * S, hlY - 0.16 * S, L.length * 0.5 + 0.012 * S);
        const bumperette = makeMesh(`front_bumperette_${tag}`, makeRoundedBox(0.08 * S, 0.21 * S, 0.10 * S, 0.02 * S, 1, 2.5), matChrome);
        bumperette.position.set(sgn * 0.44 * S, L.groundClearance + 0.10 * S, L.length * 0.5 + 0.11 * S);
        chassisPivot.add(hlBezel, hlLens, turnSig, bumperette);
    }
    hlBezelGeo.dispose();
    hlLensGeo.dispose();

    const hoodBadge = makeMesh('hood_emblem', makeRoundedBox(0.24 * S, 0.075 * S, 0.03 * S, 0.012 * S, 1, 2.6), matAccent);
    hoodBadge.position.set(0, L.groundClearance + 0.56 * S, L.length * 0.5 + 0.005 * S);
    chassisPivot.add(hoodBadge);

    const serveBay = markNamedPart(makeMesh(
        'serving_window_bay',
        makeRecessedPanel(0.18 * S, L.serveWinH, L.serveWinW, 0.048 * S, 0.13 * S, 0.012 * S, { upAxis: '-x' }),
        matTrim
    ));
    serveBay.position.set(-L.vanW * 0.5 - 0.02 * S, L.serveWinY, L.vanCenterZ);
    chassisPivot.add(serveBay);

    const serveInteriorBack = makeMesh('serving_interior_wall', makeRoundedBox(0.03 * S, L.serveWinH * 0.84, L.serveWinW * 0.90, 0.005 * S, 1, 2.6), matBody);
    serveInteriorBack.position.set(-L.vanW * 0.5 + 0.035 * S, L.serveWinY, L.vanCenterZ);
    chassisPivot.add(serveInteriorBack);

    mountSurfaceDecal('decal_serving_menu', serveInteriorBack, decalMenu, [L.serveWinW * 0.84, L.serveWinH * 0.74], {
        face: '-x', surfaceOffset: 0.006 * S, conformToSurface: false
    });

    const serveShelf = markNamedPart(makeMesh('serving_counter_shelf', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.048 * S, L.serveWinW * 1.04, 0.012 * S, 2, 2.5)), matChrome));
    serveShelf.position.set(-L.vanW * 0.5 - 0.11 * S, L.serveWinY - L.serveWinH * 0.5 - 0.02 * S, L.vanCenterZ);
    chassisPivot.add(serveShelf);

    for (const sgnZ of [-1, 1]) {
        makeStrutBetween(
            `counter_bracket_${sgnZ > 0 ? 'f' : 'r'}`,
            [-L.vanW * 0.5, L.serveWinY - L.serveWinH * 0.5 - 0.18 * S, L.vanCenterZ + sgnZ * L.serveWinW * 0.42],
            [-L.vanW * 0.5 - 0.20 * S, L.serveWinY - L.serveWinH * 0.5 - 0.03 * S, L.vanCenterZ + sgnZ * L.serveWinW * 0.42],
            0.016 * S, matChrome, { parent: chassisPivot }
        );
    }

    const hatchPivot = markNamedPart(mountPivotAtLocal('serving_hatch_pivot', chassisPivot, [
        -L.vanW * 0.5 - 0.06 * S, L.serveWinY + L.serveWinH * 0.5, L.vanCenterZ
    ], {
        role: 'serving_hatch', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'serving_hatch_offset', { rot: [0, 0, -openAmount * 1.25] });
    const hatchFrame = makeMesh('serving_hatch_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.serveWinH * 0.96, L.serveWinW * 0.96, 0.014 * S, 2, 2.5)), matBand);
    hatchFrame.position.set(0, -L.serveWinH * 0.48, 0);
    const hatchGlass = makeMesh('serving_hatch_glass', makeRoundedBox(0.024 * S, L.serveWinH * 0.68, L.serveWinW * 0.80, 0.008 * S, 1, 2.6), matGlass, false);
    hatchGlass.position.set(-0.022 * S, -L.serveWinH * 0.48, 0);
    const hatchHandle = makeMesh('serving_hatch_handle', makeRoundedBox(0.03 * S, 0.028 * S, 0.22 * S, 0.008 * S, 1, 2.6), matChrome);
    hatchHandle.position.set(-0.038 * S, -L.serveWinH * 0.88, 0);
    hatchOffset.add(hatchFrame, hatchGlass, hatchHandle);

    const awningGroup = makeGroup('serving_awning_group');
    awningGroup.position.set(-L.vanW * 0.5 - 0.01 * S, L.vanRoofY - 0.14 * S, L.vanCenterZ);
    const awningBackBar = makeMesh('awning_mount_bar', makeRoundedBox(0.05 * S, 0.06 * S, L.serveWinW * 1.14, 0.012 * S, 1, 2.5), matChrome);
    awningGroup.add(awningBackBar);
    const stripeCount = 7;
    const stripeLen = (L.serveWinW * 1.10) / stripeCount;
    for (let i = 0; i < stripeCount; i++) {
        const zOff = -L.serveWinW * 0.55 + (i + 0.5) * stripeLen;
        const sMat = i % 2 === 0 ? matAccent : matBody;
        const slat = makeMesh(`awning_slat_${i + 1}`, makeRoundedBox(0.46 * S, 0.042 * S, stripeLen * 0.96, 0.012 * S, 1, 2.4), sMat);
        slat.position.set(-0.22 * S, -0.07 * S, zOff);
        slat.rotation.z = 0.32;
        const scallop = makeMesh(`awning_scallop_${i + 1}`, makeRoundedBox(0.035 * S, 0.095 * S, stripeLen * 0.92, 0.014 * S, 1, 2.4), sMat);
        scallop.position.set(-0.43 * S, -0.17 * S, zOff);
        awningGroup.add(slat, scallop);
    }
    chassisPivot.add(awningGroup);

    const sideMarquee = makeMesh('side_neon_marquee', makeRoundedBox(0.04 * S, 0.11 * S, L.serveWinW * 0.96, 0.014 * S, 1, 2.5), matNeonMenu, false);
    sideMarquee.position.set(-L.vanW * 0.5 - 0.025 * S, L.vanRoofY - 0.04 * S, L.vanCenterZ);
    chassisPivot.add(sideMarquee);

    mountSurfaceDecal('decal_left_livery', vanBody, decalLivery, [L.vanLen * 0.72, L.vanH * 0.62], {
        face: '+x', surfaceOffset: 0.006 * S, offsetUV: [0, 0.04 * S], conformToSurface: false
    });

    const leftVent = makeMesh('left_side_vent', makeRecessedPanel(0.06 * S, 0.24 * S, 0.36 * S, 0.02 * S, 0.035 * S, 0.008 * S, { upAxis: '+x' }), matTrim);
    leftVent.position.set(L.vanW * 0.5 + 0.005 * S, L.beltlineY + 0.28 * S, L.vanBackZ + 0.32 * S);
    chassisPivot.add(leftVent);

    const rearBumper = markNamedPart(makeMesh('rear_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.14 * S, 0.18 * S, 0.028 * S, 2, 2.5)), matChrome));
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.03 * S);
    chassisPivot.add(rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rWinFrame = makeMesh(`rear_window_frame_${tag}`, makeRecessedPanel(0.56 * S, 0.44 * S, 0.07 * S, 0.032 * S, 0.04 * S, 0.01 * S, { upAxis: '-z' }), matTrim);
        rWinFrame.position.set(sgn * 0.42 * S, L.serveWinY + 0.12 * S, L.vanBackZ - 0.01 * S);
        const rWinGlass = makeMesh(`rear_window_glass_${tag}`, makeRoundedBox(0.46 * S, 0.34 * S, 0.022 * S, 0.008 * S, 1, 2.6), matGlass, false);
        rWinGlass.position.set(sgn * 0.42 * S, L.serveWinY + 0.12 * S, L.vanBackZ - 0.015 * S);
        const rHandle = makeMesh(`rear_door_handle_${tag}`, makeRoundedBox(0.032 * S, 0.16 * S, 0.045 * S, 0.008 * S, 1, 2.6), matChrome);
        rHandle.position.set(sgn * 0.08 * S, L.beltlineY + 0.18 * S, L.vanBackZ - 0.032 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.12 * S, 0.06 * S, 0.02 * S, 0.03 * S, 0.008 * S, { upAxis: '-z' }), matChrome);
        tlBezel.position.set(sgn * 0.72 * S, L.beltlineY - 0.22 * S, -L.length * 0.5 + 0.005 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.072 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.beltlineY - 0.22 * S, -L.length * 0.5 - 0.018 * S);
        chassisPivot.add(rWinFrame, rWinGlass, rHandle, tlBezel, tlLens);
    }

    const plateHolder = makeMesh('rear_plate_holder', makeRoundedBox(0.38 * S, 0.18 * S, 0.03 * S, 0.008 * S, 1, 2.6), matTrim);
    plateHolder.position.set(0, L.groundClearance + 0.38 * S, -L.length * 0.5 - 0.01 * S);
    chassisPivot.add(plateHolder);
    mountSurfaceDecal('decal_license_plate', plateHolder, decalPlate, [0.34 * S, 0.15 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: false
    });

    const exhaustGeo = makeLatheProfile([[0.032 * S, 0], [0.04 * S, 0.02 * S], [0.04 * S, 0.16 * S], [0.028 * S, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('rear_exhaust_pipe', exhaustGeo, matChrome);
    exhaustPipe.position.set(0.54 * S, L.groundClearance + 0.05 * S, -L.length * 0.5 - 0.06 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const ladderX = 0.68 * S;
    const ladderZ = L.vanBackZ - 0.08 * S;
    for (const dx of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladderX + dx, L.beltlineY - 0.10 * S, ladderZ], [ladderX + dx, L.vanRoofY + 0.06 * S, ladderZ], 0.016 * S, matChrome, { parent: chassisPivot });
    }
    for (let r = 0; r < 4; r++) {
        const ry = L.beltlineY + (0.08 + r * 0.30) * S;
        makeStrutBetween(`rear_ladder_rung_${r + 1}`, [ladderX - 0.14 * S, ry, ladderZ], [ladderX + 0.14 * S, ry, ladderZ], 0.013 * S, matChrome, { parent: chassisPivot });
    }

    const acUnit = markNamedPart(makeMesh('roof_ac_unit', makeRecessedPanel(0.76 * S, 0.18 * S, 0.68 * S, 0.06 * S, 0.05 * S, 0.02 * S, { upAxis: '+y' }), matBody));
    acUnit.position.set(0, L.vanRoofY + 0.15 * S, L.vanBackZ + 0.58 * S);
    chassisPivot.add(acUnit);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`roof_rail_${tag}`, [sgn * L.vanW * 0.42, L.vanRoofY + 0.13 * S, L.vanBackZ + 0.22 * S], [sgn * L.vanW * 0.42, L.vanRoofY + 0.13 * S, L.vanFrontZ - 0.22 * S], 0.018 * S, matChrome, { parent: chassisPivot });
        for (const zPost of [L.vanBackZ + 0.26 * S, L.vanCenterZ, L.vanFrontZ - 0.26 * S]) {
            makeStrutBetween(`roof_rail_post_${tag}_${Math.round((zPost + 5) * 10)}`, [sgn * L.vanW * 0.42, L.vanRoofY + 0.04 * S, zPost], [sgn * L.vanW * 0.42, L.vanRoofY + 0.13 * S, zPost], 0.015 * S, matChrome, { parent: chassisPivot });
        }
    }

    for (let i = -1; i <= 1; i++) {
        const fMark = makeMesh(`roof_marker_front_${i + 2}`, makeRoundedBox(0.09 * S, 0.042 * S, 0.06 * S, 0.012 * S, 1, 2.5), matMarkerAmber, false);
        fMark.position.set(i * 0.36 * S, L.cabRoofY + 0.04 * S, L.doorFrontZ - 0.22 * S);
        const rMark = makeMesh(`roof_marker_rear_${i + 2}`, makeRoundedBox(0.09 * S, 0.042 * S, 0.06 * S, 0.012 * S, 1, 2.5), matTailLight, false);
        rMark.position.set(i * 0.36 * S, L.vanRoofY + 0.05 * S, L.vanBackZ + 0.08 * S);
        chassisPivot.add(fMark, rMark);
    }

    const hornGroup = makeGroup('roof_pa_speaker');
    hornGroup.position.set(0.56 * S, L.cabRoofY + 0.13 * S, L.doorFrontZ - 0.36 * S);
    const hornGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.052 * S, 0.10 * S], [0.13 * S, 0.26 * S], [0.115 * S, 0.26 * S], [0.04 * S, 0.12 * S], [0, 0.10 * S]], 14);
    hornGeo.rotateX(Math.PI * 0.5);
    const hornBell = markNamedPart(makeMesh('pa_speaker_horn', hornGeo, matChrome));
    const hornPost = makeMesh('pa_speaker_post', makeRoundedBox(0.048 * S, 0.12 * S, 0.06 * S, 0.01 * S, 1, 2.5), matTrim);
    hornPost.position.set(0, -0.08 * S, 0.04 * S);
    hornGroup.add(hornBell, hornPost);
    chassisPivot.add(hornGroup);
    hornGeo.dispose();

    if (hasRoofCone) {
        const coneGroup = makeGroup('roof_ice_cream_cone_group');
        coneGroup.position.set(0, L.vanRoofY + 0.08 * S, L.vanCenterZ + 0.34 * S);

        const pedestalGeo = makeLatheProfile([[0, 0], [0.34 * S, 0], [0.30 * S, 0.08 * S], [0.22 * S, 0.12 * S], [0, 0.12 * S]], 16);
        const pedestal = markNamedPart(makeMesh('roof_cone_pedestal', pedestalGeo, matAccent));
        coneGroup.add(pedestal);
        pedestalGeo.dispose();

        const coneTilt = makeGroup('roof_cone_tilt');
        coneTilt.position.set(0, 0.10 * S, 0);
        coneTilt.rotation.z = -0.16;
        coneTilt.rotation.x = 0.08;

        const waffleGeo = makeLatheProfile([
            [0, 0], [0.07 * S, 0.02 * S], [0.24 * S, 0.46 * S], [0.27 * S, 0.54 * S], [0.24 * S, 0.56 * S], [0, 0.54 * S]
        ], 16);
        const waffleMesh = markNamedPart(makeMesh('roof_cone_waffle', waffleGeo, matWaffle));
        coneTilt.add(waffleMesh);
        waffleGeo.dispose();

        const scoopBot = makeMesh('roof_cone_scoop_lower', makeSmoothBlob(0.28 * S, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2, scaleY: 0.84, seed: 11 }), matScoopMid);
        scoopBot.position.set(0, 0.64 * S, 0);
        const scoopTop = makeMesh('roof_cone_scoop_upper', makeSmoothBlob(0.22 * S, { wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.6, scaleY: 0.90, seed: 23 }), matScoopTop);
        scoopTop.position.set(0.02 * S, 0.88 * S, 0.01 * S);
        const swirlTipGeo = makeLatheProfile([[0, 0], [0.10 * S, 0], [0.06 * S, 0.11 * S], [0.015 * S, 0.18 * S], [0, 0.19 * S]], 12);
        const swirlTip = makeMesh('roof_cone_swirl_tip', swirlTipGeo, matScoopTop);
        swirlTip.position.set(0.03 * S, 1.04 * S, 0.02 * S);
        swirlTip.rotation.z = -0.22;
        const cherry = makeMesh('roof_cone_cherry', makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.02, seed: 5 }), matCherry);
        cherry.position.set(-0.11 * S, 1.03 * S, 0.08 * S);

        coneTilt.add(scoopBot, scoopTop, swirlTip, cherry);
        swirlTipGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const sprinkle = makeMesh(`roof_cone_sprinkle_${i + 1}`, makeRoundedBox(0.022 * S, 0.065 * S, 0.022 * S, 0.008 * S, 1, 2.4), i % 2 === 0 ? matAccent : matBand);
            sprinkle.position.set(Math.cos(ang) * 0.21 * S, 0.86 * S + (i % 2) * 0.06 * S, Math.sin(ang) * 0.21 * S);
            sprinkle.rotation.set(0.5 * Math.sin(ang), ang, 0.6 * Math.cos(ang));
            coneTilt.add(sprinkle);
        }

        coneGroup.add(coneTilt);
        chassisPivot.add(coneGroup);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matAccent);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.38 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('serving_counter_slot', chassisPivot, [-L.vanW * 0.5 - 0.12 * S, L.serveWinY - L.serveWinH * 0.5 + 0.01 * S, L.vanCenterZ], [0, -Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('roof_mount', chassisPivot, [0, L.vanRoofY + 0.09 * S, L.vanCenterZ + 0.34 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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