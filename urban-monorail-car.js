// Asset: urban_monorail_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Straddle-Beam Express Transit Car
// Features: Arch-cutout chassis, lofted bullet nose/tail, recessed sliding plug doors, interior seats, rooftop HVAC

export const meta = {
    id: 'urban_monorail_car',
    name: 'Urban Monorail Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['monorail', 'train', 'transit', 'metro', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_glacier', options: ['metro_glacier', 'kl_emerald', 'cyber_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.4, step: 0.5 },
        hasRoofHvac: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Express', values: { colorway: 'metro_glacier', accentColor: '', carLength: 6.4, hasRoofHvac: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shuttle', values: { colorway: 'kl_emerald', accentColor: '', carLength: 5.4, hasRoofHvac: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Express Boarding', values: { colorway: 'metro_glacier', accentColor: '', carLength: 7.4, hasRoofHvac: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Obsidian Line', values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', carLength: 6.4, hasRoofHvac: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Emerald Rapid Open', values: { colorway: 'kl_emerald', accentColor: '#FF9E2C', carLength: 6.9, hasRoofHvac: true, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['monorail_elevated_guideway', 'monorail_station_platform', 'metro_ticket_kiosk', 'transit_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel, makeLoftSurface,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_glacier', 'kl_emerald', 'cyber_obsidian'], 'metro_glacier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 5.4, 7.4, 6.4);
    const hasRoofHvac = options.hasRoofHvac !== undefined ? Boolean(options.hasRoofHvac) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasRoofHvac, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_glacier: { body: '#EEF5FB', stripe: '#2F6FD6', trim: '#252B36', roof: '#D6DFE8', seat: '#2F6FD6', rim: '#C2CDD8', light: '#00E5FF' },
        kl_emerald: { body: '#F4F7F6', stripe: '#2E8B63', trim: '#222830', roof: '#DCE4E2', seat: '#3B8C5A', rim: '#D4A24C', light: '#FF9E2C' },
        cyber_obsidian: { body: '#2B313C', stripe: '#00B8D9', trim: '#171B22', roof: '#363E4D', seat: '#3A4658', rim: '#8C96A6', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_glacier;
    const accentHex = resolveHex(accentColor, pal.stripe);
    const lightHex = resolveHex(accentColor, pal.light);

    const bodyLen = carLength * 0.76 * S;
    const noseLen = carLength * 0.14 * S;
    const tailLen = carLength * 0.10 * S;
    const L = strictLayout({
        S,
        totalLength: carLength * S,
        bodyLen,
        halfBodyLen: bodyLen * 0.5,
        noseLen,
        tailLen,
        width: 2.16 * S,
        halfW: 1.08 * S,
        groundClearance: 0.24 * S,
        floorY: 0.62 * S,
        beltlineY: 1.08 * S,
        windowTopY: 1.96 * S,
        roofY: 2.26 * S,
        rWheel: 0.36 * S,
        tireW: 0.26 * S,
        trackHalfW: 0.84 * S,
        frontAxleZ: bodyLen * 0.34,
        rearAxleZ: -bodyLen * 0.34,
        doorW: 1.12 * S,
        doorHalfW: 0.56 * S,
        doorBotY: 0.38 * S,
        doorTopY: 1.98 * S,
        doorSlideMax: 0.72 * S,
        driverZ: bodyLen * 0.5 - 0.34 * S,
        hasRoofHvac
    });

    const matBody = makeMat('mat_mono_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.14, hdrClearcoat: 0.78 });
    const matStripe = makeMat('mat_mono_stripe', 'primary_surface', { color: accentHex, roughness: 0.26, metalness: 0.16, hdrClearcoat: 0.65 });
    const matRoof = makeMat('mat_mono_roof', 'secondary_trim', { color: pal.roof, roughness: 0.44, metalness: 0.12, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_mono_trim', 'secondary_trim', { color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave' });
    const matSeat = makeMat('mat_mono_seat', 'cloth_accent', { color: pal.seat, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matFloor = makeMat('mat_mono_floor', 'secondary_trim', { color: '#39404C', roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matHazard = makeMat('mat_mono_hazard', 'secondary_trim', { color: '#F2B705', roughness: 0.58, metalness: 0.04 });
    const matSteel = makeMat('mat_mono_steel', 'metal_hardware', { color: '#C6D0DA', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkIron = makeMat('mat_mono_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84 });
    const matTire = makeMat('mat_mono_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_mono_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_mono_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_mono_caliper', 'primary_surface', { color: accentHex, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_mono_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.09, metalness: 0.16, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matHeadLight = makeMat('mat_mono_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_mono_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabinLight = makeMat('mat_mono_cabin_light', 'emissive_core', {
        color: '#FFF4DC', roughness: 0.20, metalness: 0.02,
        emissive: '#FFE8B8', emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.18, nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.95, nightUseAccent: false
    });

    const decalDest = makeCanvasDecal('mat_decal_dest', (ctx, w, h) => {
        ctx.fillStyle = '#12161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3544';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M1 · CITY EXPRESS', w * 0.5, h * 0.52, w - 36);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.18,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.38, nightEmissive: lightHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalLivery = makeCanvasDecal('mat_decal_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(24, h * 0.24);
        ctx.lineTo(w - 60, h * 0.24);
        ctx.lineTo(w - 20, h * 0.54);
        ctx.lineTo(24, h * 0.54);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LINE 01 · RAPID', 48, h * 0.40, w - 120);
        ctx.fillStyle = '#252B36';
        ctx.fillRect(24, h * 0.64, w * 0.42, 16);
    }, { width: 512, height: 256, transparent: true, roughness: 0.28 });

    const decalMfd = makeCanvasDecal('mat_decal_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('SPD 82 KM/H', 26, 62, w - 52);
        ctx.fillStyle = '#56E39F';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('ATO: ACTIVE · LINE M1', 26, 114, w - 52);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(26, 148, w * 0.65, 22);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_glacier;
        const ax = rHex(applied.accentColor, p.stripe);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_mono_body) matByName.mat_mono_body.color.set(p.body);
        if (matByName.mat_mono_stripe) matByName.mat_mono_stripe.color.set(ax);
        if (matByName.mat_mono_roof) matByName.mat_mono_roof.color.set(p.roof);
        if (matByName.mat_mono_seat) matByName.mat_mono_seat.color.set(p.seat);
        if (matByName.mat_mono_rim) matByName.mat_mono_rim.color.set(p.rim);
        if (matByName.mat_mono_caliper) matByName.mat_mono_caliper.color.set(ax);
        if (matByName.mat_mono_headlight) {
            matByName.mat_mono_headlight.color.set(lx);
            setDayEmissive(matByName.mat_mono_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_mono_headlight, lx, 1.55);
        }
        if (matByName.mat_decal_dest) {
            setDayEmissive(matByName.mat_decal_dest, lx, 0.38);
            setNightEmissive(matByName.mat_decal_dest, lx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-5, 5] }
    }));

    // 1. Primary Lower Chassis with Arch Cutouts & Side Door Apertures
    const lowerGeo = makeWheelWellChassis({
        length: L.bodyLen,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.0,
        trunkSlopeDrop: 0.0,
        hoodLength: 0.16 * S,
        trunkLength: 0.16 * S,
        doorCutout: { zRear: -L.doorHalfW, zFront: L.doorHalfW, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.06 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('monorail_lower_chassis', lowerGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    lowerGeo.dispose();

    // Accent livery waist bands flanking the door aperture on both sides
    const segLen = (L.halfBodyLen - L.doorHalfW - 0.06 * S);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (const [zTag, zCtr] of [['fwd', L.doorHalfW + segLen * 0.5 + 0.03 * S], ['aft', -(L.doorHalfW + segLen * 0.5 + 0.03 * S)]]) {
            const band = makeMesh(`waist_stripe_${sideTag}_${zTag}`, makeRoundedBox(0.032 * S, 0.16 * S, segLen, 0.008 * S, 1, 2.5), matStripe);
            band.position.set(sgn * (L.halfW + 0.006 * S), L.beltlineY - 0.14 * S, zCtr);
            chassisPivot.add(band);
        }
        // Straddle-beam under-skirt rail between wheel wells
        const midSkirtLen = (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.48;
        const skirt = makeMesh(`straddle_skirt_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, midSkirtLen, 0.02 * S, 2, 2.4)), matTrim);
        skirt.position.set(sgn * (L.halfW - 0.09 * S), L.groundClearance + 0.06 * S, 0);
        chassisPivot.add(skirt);
    }

    // 2. Sculpted Bullet Nose (+Z) & Aerodynamic Tail (-Z)
    const sBodyProfile = [
        [-L.halfW, L.groundClearance + 0.08 * S],
        [L.halfW, L.groundClearance + 0.08 * S],
        [L.halfW, L.beltlineY],
        [L.halfW * 0.90, L.windowTopY],
        [L.halfW * 0.68, L.roofY],
        [-L.halfW * 0.68, L.roofY],
        [-L.halfW * 0.90, L.windowTopY],
        [-L.halfW, L.beltlineY]
    ];
    const nosePts = [
        [0, 0, L.halfBodyLen - 0.05 * S],
        [0, 0, L.halfBodyLen + L.noseLen * 0.38],
        [0, 0, L.halfBodyLen + L.noseLen * 0.76],
        [0, 0, L.halfBodyLen + L.noseLen]
    ];
    const noseStations = [
        { t: 0.0, profile: sBodyProfile, scaleX: 0.995, scaleY: 0.995 },
        { t: 0.38, profile: sBodyProfile, scaleX: 0.92, scaleY: 0.93 },
        { t: 0.76, profile: sBodyProfile, scaleX: 0.70, scaleY: 0.72 },
        { t: 1.0, profile: sBodyProfile, scaleX: 0.34, scaleY: 0.36 }
    ];
    const noseGeo = makeLoftSurface(nosePts, noseStations, { tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const noseMesh = markNamedPart(makeMesh('monorail_bullet_nose', noseGeo, matBody));
    noseMesh.position.set(0, -0.02 * S, 0);
    chassisPivot.add(noseMesh);
    noseGeo.dispose();

    const tailPts = [
        [0, 0, -L.halfBodyLen + 0.05 * S],
        [0, 0, -L.halfBodyLen - L.tailLen * 0.52],
        [0, 0, -L.halfBodyLen - L.tailLen]
    ];
    const tailStations = [
        { t: 0.0, profile: sBodyProfile, scaleX: 0.995, scaleY: 0.995 },
        { t: 0.52, profile: sBodyProfile, scaleX: 0.93, scaleY: 0.95 },
        { t: 1.0, profile: sBodyProfile, scaleX: 0.80, scaleY: 0.84 }
    ];
    const tailGeo = makeLoftSurface(tailPts, tailStations, { tubularSeg: 8, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const tailMesh = markNamedPart(makeMesh('monorail_rear_tail', tailGeo, matBody));
    tailMesh.position.set(0, -0.01 * S, 0);
    chassisPivot.add(tailMesh);
    tailGeo.dispose();

    // Panoramic Sloped Front Windshield & Destination LED Sign
    const frontWindshield = makeMesh('front_windshield_glass', makeRoundedBox(L.width * 0.74, 0.74 * S, 0.06 * S, 0.02 * S, 2, 2.5), matGlass, false);
    frontWindshield.userData.aoOccluder = false;
    frontWindshield.rotation.x = -0.44;
    frontWindshield.position.set(0, L.beltlineY + 0.44 * S, L.halfBodyLen + L.noseLen * 0.46);
    const frontBrow = makeMesh('front_dest_bezel', makeRecessedPanel(L.width * 0.58, 0.22 * S, 0.10 * S, 0.024 * S, 0.036 * S, 0.010 * S), matTrim);
    frontBrow.rotation.x = -0.22;
    frontBrow.position.set(0, L.windowTopY + 0.06 * S, L.halfBodyLen + L.noseLen * 0.16);
    chassisPivot.add(frontWindshield, frontBrow);
    mountSurfaceDecal('front_dest_led', frontBrow, decalDest, [L.width * 0.50, 0.14 * S], { face: '+z', surfaceOffset: 0.005, conformToSurface: false, parent: frontBrow });

    // Front Bumper Anti-Climber & Twin LED Headlight Pods
    const frontBumper = makeMesh('front_anti_climber', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.74, 0.16 * S, 0.20 * S, 0.024 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.18 * S, L.halfBodyLen + L.noseLen - 0.04 * S);
    chassisPivot.add(frontBumper);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_pod_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.10 * S, 0.020 * S, 0.035 * S, 0.008 * S), matTrim);
        hlBezel.rotation.y = sgn * 0.26;
        hlBezel.position.set(sgn * 0.54 * S, L.beltlineY - 0.26 * S, L.halfBodyLen + L.noseLen * 0.72);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.08 * S, 0.03 * S, 0.010 * S, 1, 2.6), matHeadLight, false);
        hlLens.rotation.y = sgn * 0.26;
        hlLens.position.set(sgn * 0.55 * S, L.beltlineY - 0.26 * S, L.halfBodyLen + L.noseLen * 0.76);
        chassisPivot.add(hlBezel, hlLens);
    }

    // Rear Gangway Diaphragm, Scharfenberg Auto-Coupler & Taillight Bar (back_34 detail)
    const rearGangway = makeMesh('rear_gangway_bellows', makeRecessedPanel(L.width * 0.52, 1.38 * S, 0.20 * S, 0.09 * S, 0.09 * S, 0.018 * S), matTrim);
    rearGangway.rotation.y = Math.PI;
    rearGangway.position.set(0, L.floorY + 0.74 * S, -L.halfBodyLen - L.tailLen - 0.04 * S);
    const rearGlass = makeMesh('rear_gangway_window', makeRoundedBox(L.width * 0.30, 0.56 * S, 0.04 * S, 0.012 * S, 1, 2.5), matGlass, false);
    rearGlass.userData.aoOccluder = false;
    rearGlass.position.set(0, L.floorY + 0.98 * S, -L.halfBodyLen - L.tailLen - 0.06 * S);
    const couplerGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.11 * S, 0.12 * S], [0.15 * S, 0.22 * S], [0.14 * S, 0.30 * S], [0, 0.30 * S]], 10);
    couplerGeo.rotateX(-Math.PI * 0.5);
    const rearCoupler = markNamedPart(makeMesh('rear_auto_coupler', couplerGeo, matDarkIron));
    rearCoupler.position.set(0, L.groundClearance + 0.24 * S, -L.halfBodyLen - L.tailLen + 0.04 * S);
    couplerGeo.dispose();
    const rearTailBar = makeMesh('rear_taillight_bar', makeRoundedBox(L.width * 0.68, 0.09 * S, 0.05 * S, 0.014 * S, 1, 2.6), matTailLight, false);
    rearTailBar.position.set(0, L.beltlineY - 0.14 * S, -L.halfBodyLen - L.tailLen - 0.01 * S);
    const rearDest = makeMesh('rear_dest_bezel', makeRecessedPanel(L.width * 0.44, 0.18 * S, 0.08 * S, 0.02 * S, 0.03 * S, 0.008 * S), matTrim);
    rearDest.rotation.y = Math.PI;
    rearDest.position.set(0, L.windowTopY + 0.02 * S, -L.halfBodyLen - L.tailLen + 0.01 * S);
    chassisPivot.add(rearGangway, rearGlass, rearCoupler, rearTailBar, rearDest);

    // 3. Upper Cabin Roof Crown, Side Mullions & Panoramic Windows
    const roofCrown = markNamedPart(makeMesh('monorail_roof_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.30 * S, L.bodyLen + 0.04 * S, 0.11 * S, 2, 2.5, { taper: 0.84 })), matRoof));
    roofCrown.position.set(0, L.windowTopY + 0.15 * S, 0);
    chassisPivot.add(roofCrown);

    const winH = L.windowTopY - L.beltlineY;
    const winMidY = L.beltlineY + winH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Upper & lower window rail headers
        const headerTop = makeMesh(`win_header_top_${tag}`, makeRoundedBox(0.10 * S, 0.08 * S, L.bodyLen, 0.014 * S, 1, 2.4), matTrim);
        headerTop.position.set(sgn * (L.halfW - 0.08 * S), L.windowTopY - 0.02 * S, 0);
        const headerBot = makeMesh(`win_header_bot_${tag}`, makeRoundedBox(0.08 * S, 0.06 * S, L.bodyLen, 0.012 * S, 1, 2.4), matTrim);
        headerBot.position.set(sgn * (L.halfW - 0.06 * S), L.beltlineY + 0.01 * S, 0);
        chassisPivot.add(headerTop, headerBot);

        // Modular window piers & panoramic glass panes (fwd & aft of sliding doors)
        const pillarZs = [-L.halfBodyLen + 0.08 * S, -L.doorHalfW - 0.06 * S, L.doorHalfW + 0.06 * S, L.halfBodyLen - 0.08 * S];
        for (const [idx, pz] of pillarZs.entries()) {
            const pier = makeMesh(`cabin_pillar_${tag}_${idx}`, makeRoundedBox(0.12 * S, winH + 0.04 * S, 0.13 * S, 0.018 * S, 1, 2.4), matBody);
            pier.position.set(sgn * (L.halfW - 0.07 * S), winMidY, pz);
            chassisPivot.add(pier);
        }
        const paneLen = (L.halfBodyLen - L.doorHalfW - 0.22 * S);
        for (const [zTag, zCtr] of [['fwd', L.doorHalfW + 0.11 * S + paneLen * 0.5], ['aft', -(L.doorHalfW + 0.11 * S + paneLen * 0.5)]]) {
            const glassPane = makeMesh(`side_window_${tag}_${zTag}`, makeRoundedBox(0.036 * S, winH - 0.08 * S, paneLen, 0.008 * S, 1, 2.6), matGlass, false);
            glassPane.userData.aoOccluder = false;
            glassPane.position.set(sgn * (L.halfW - 0.09 * S), winMidY, zCtr);
            const midMullion = makeMesh(`window_mullion_${tag}_${zTag}`, makeRoundedBox(0.065 * S, winH - 0.02 * S, 0.075 * S, 0.010 * S, 1, 2.5), matTrim);
            midMullion.position.set(sgn * (L.halfW - 0.075 * S), winMidY, zCtr);
            chassisPivot.add(glassPane, midMullion);
        }
    }

    // 4. Recessed Vestibules & Articulated Sliding Plug Doors (door_l_pivot, door_r_pivot)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const upAxis = sgn > 0 ? '+x' : '-x';
        const vestH = L.doorTopY - L.doorBotY;
        const vestMidY = L.doorBotY + vestH * 0.5;
        const vestibule = makeMesh(`door_vestibule_${side}`, makeRecessedPanel(0.24 * S, vestH, L.doorW + 0.08 * S, 0.06 * S, 0.18 * S, 0.014 * S, { upAxis }), matTrim);
        vestibule.position.set(sgn * (L.halfW - 0.13 * S), vestMidY, 0);
        const stepSill = makeMesh(`door_step_sill_${side}`, makeRoundedBox(0.22 * S, 0.06 * S, L.doorW - 0.06 * S, 0.010 * S, 1, 2.4), matHazard);
        stepSill.position.set(sgn * (L.halfW - 0.12 * S), L.floorY - 0.02 * S, 0);
        const doorRail = makeMesh(`door_slide_rail_${side}`, makeRoundedBox(0.05 * S, 0.05 * S, L.doorW + L.doorSlideMax + 0.16 * S, 0.010 * S, 1, 2.4), matSteel);
        doorRail.position.set(sgn * (L.halfW + 0.012 * S), L.doorTopY + 0.03 * S, -L.doorSlideMax * 0.45);
        chassisPivot.add(vestibule, stepSill, doorRail);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * (L.halfW + 0.026 * S), vestMidY, 0], {
            role: 'sliding_door', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] }, defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, 0, 0], pos: [0, 0, -openAmount * L.doorSlideMax] });
        const doorLower = makeMesh(`door_panel_lower_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.beltlineY - L.doorBotY + 0.04 * S, L.doorW, 0.016 * S, 2, 2.5)), matBody);
        doorLower.position.set(0, -(vestH * 0.5) + (L.beltlineY - L.doorBotY) * 0.5, 0);
        const doorStripe = makeMesh(`door_stripe_${side}`, makeRoundedBox(0.072 * S, 0.15 * S, L.doorW - 0.04 * S, 0.008 * S, 1, 2.5), matStripe);
        doorStripe.position.set(sgn * 0.006 * S, -(vestH * 0.5) + (L.beltlineY - L.doorBotY) - 0.14 * S, 0);
        const doorFrame = makeMesh(`door_window_frame_${side}`, makeRecessedPanel(0.065 * S, L.doorTopY - L.beltlineY, L.doorW, 0.09 * S, 0.026 * S, 0.012 * S, { upAxis }), matTrim);
        doorFrame.position.set(0, (L.beltlineY - vestMidY) + (L.doorTopY - L.beltlineY) * 0.5, 0);
        const doorGlass = makeMesh(`door_window_glass_${side}`, makeRoundedBox(0.028 * S, (L.doorTopY - L.beltlineY) - 0.16 * S, L.doorW - 0.18 * S, 0.008 * S, 1, 2.5), matGlass, false);
        doorGlass.userData.aoOccluder = false;
        doorGlass.position.set(0, (L.beltlineY - vestMidY) + (L.doorTopY - L.beltlineY) * 0.5, 0);
        doorHost.add(doorLower, doorStripe, doorFrame, doorGlass);
    }

    // 5. Full Transit Interior (Floor, Driver Desk + MFD, 6 Passenger Seats, Stanchions, Ceiling Light)
    const cabinFloor = makeMesh('cabin_floor_deck', makeRoundedBox(L.width - 0.24 * S, 0.08 * S, L.bodyLen - 0.16 * S, 0.012 * S, 1, 2.4), matFloor);
    cabinFloor.position.set(0, L.floorY - 0.04 * S, 0);
    const ceilingStrip = makeMesh('cabin_ceiling_light', makeRoundedBox(0.28 * S, 0.03 * S, L.bodyLen * 0.78, 0.008 * S, 1, 2.4), matCabinLight, false);
    ceilingStrip.position.set(0, L.windowTopY + 0.02 * S, 0);
    chassisPivot.add(cabinFloor, ceilingStrip);

    // Driver Cockpit Desk & Bucket Seat (+Z)
    const driverDesk = makeMesh('driver_control_desk', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.44 * S, 0.48 * S, 0.03 * S, 2, 2.4)), matTrim);
    driverDesk.position.set(0, L.floorY + 0.36 * S, L.halfBodyLen + 0.02 * S);
    const mfdHood = makeMesh('driver_mfd_console', makeRoundedBox(0.54 * S, 0.28 * S, 0.12 * S, 0.018 * S, 1, 2.4), matDarkIron);
    mfdHood.rotation.x = 0.36;
    mfdHood.position.set(0, L.floorY + 0.66 * S, L.halfBodyLen - 0.08 * S);
    chassisPivot.add(driverDesk, mfdHood);
    mountSurfaceDecal('driver_mfd_screen', mfdHood, decalMfd, [0.44 * S, 0.20 * S], { face: '-z', surfaceOffset: 0.005, conformToSurface: false, parent: mfdHood });

    const driverSeatBase = makeMesh('driver_seat_cushion', makeRoundedBox(0.46 * S, 0.14 * S, 0.44 * S, 0.03 * S, 1, 2.4), matSeat);
    driverSeatBase.position.set(0, L.floorY + 0.36 * S, L.driverZ);
    const driverSeatBack = makeMesh('driver_seat_backrest', makeRoundedBox(0.44 * S, 0.56 * S, 0.12 * S, 0.03 * S, 1, 2.4), matSeat);
    driverSeatBack.rotation.x = -0.14;
    driverSeatBack.position.set(0, L.floorY + 0.66 * S, L.driverZ - 0.18 * S);
    const driverPedestal = makeMesh('driver_seat_pedestal', makeRoundedBox(0.22 * S, 0.30 * S, 0.22 * S, 0.02 * S, 1, 2.4), matDarkIron);
    driverPedestal.position.set(0, L.floorY + 0.15 * S, L.driverZ);
    chassisPivot.add(driverSeatBase, driverSeatBack, driverPedestal);

    // 6 Passenger Seats (3 per side) + Stanchion Grab Poles
    const seatZs = [L.doorHalfW + 0.58 * S, -(L.doorHalfW + 0.42 * S), -(L.doorHalfW + 1.12 * S)];
    let seatIdx = 1;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (const [i, sz] of seatZs.entries()) {
            const seatCush = makeMesh(`pax_seat_cush_${sideTag}_${i}`, makeRoundedBox(0.42 * S, 0.12 * S, 0.46 * S, 0.028 * S, 1, 2.4), matSeat);
            seatCush.position.set(sgn * 0.68 * S, L.floorY + 0.36 * S, sz);
            const seatBack = makeMesh(`pax_seat_back_${sideTag}_${i}`, makeRoundedBox(0.11 * S, 0.52 * S, 0.44 * S, 0.024 * S, 1, 2.4), matSeat);
            seatBack.position.set(sgn * 0.86 * S, L.floorY + 0.62 * S, sz);
            chassisPivot.add(seatCush, seatBack);
            addSocket(`passenger_seat_${seatIdx}`, chassisPivot, [sgn * 0.62 * S, L.floorY + 0.42 * S, sz], [0, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, 0], { accepts: ['character_rider'] });
            seatIdx += 1;
        }
        makeStrutBetween(`grab_pole_${sideTag}_fwd`, [sgn * 0.44 * S, L.floorY, L.doorHalfW + 0.04 * S], [sgn * 0.44 * S, L.windowTopY, L.doorHalfW + 0.04 * S], 0.022 * S, matSteel, { parent: chassisPivot });
        makeStrutBetween(`grab_pole_${sideTag}_aft`, [sgn * 0.44 * S, L.floorY, -L.doorHalfW - 0.04 * S], [sgn * 0.44 * S, L.windowTopY, -L.doorHalfW - 0.04 * S], 0.022 * S, matSteel, { parent: chassisPivot });
        makeStrutBetween(`overhead_rail_${sideTag}`, [sgn * 0.44 * S, L.windowTopY - 0.14 * S, -L.halfBodyLen + 0.5 * S], [sgn * 0.44 * S, L.windowTopY - 0.14 * S, L.halfBodyLen - 0.6 * S], 0.020 * S, matSteel, { parent: chassisPivot });
    }

    // 6. Straddle-Beam Bogie Wheels, Stabilizer Guide Rollers & Mechanical Bridges
    const guideRollerGeo = makeLatheProfile([[0, -0.05 * S], [0.11 * S, -0.05 * S], [0.12 * S, 0], [0.11 * S, 0.05 * S], [0, 0.05 * S]], 10);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`bogie_axle_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matDarkIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-18, 18] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            // Horizontal straddle guide wheel tucked under bogie housing
            const guideRoller = makeMesh(`guide_roller_${axleTag}${side}`, guideRollerGeo, matTire);
            guideRoller.position.set(sgn * (L.halfW - 0.18 * S), L.groundClearance + 0.04 * S, zPos + (axleTag === 'f' ? -0.48 * S : 0.48 * S));
            chassisPivot.add(guideRoller);
        }
    }
    guideRollerGeo.dispose();

    // 7. Rooftop Equipment (hasRoofHvac structure toggle + Hero Asymmetry for top_down)
    if (hasRoofHvac) {
        for (const [idx, hz] of [[0, L.bodyLen * 0.20], [1, -L.bodyLen * 0.22]]) {
            const hvacPod = markNamedPart(makeMesh(`roof_hvac_pod_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.24 * S, 1.38 * S, 0.06 * S, 2, 2.4, { taper: 0.86 })), matRoof));
            hvacPod.position.set(0, L.roofY + 0.09 * S, hz);
            const hvacGrille = makeMesh(`roof_hvac_grille_${idx}`, makeRecessedPanel(0.86 * S, 0.06 * S, 0.96 * S, 0.06 * S, 0.032 * S, 0.010 * S, { upAxis: '+y' }), matTrim);
            hvacGrille.position.set(0, L.roofY + 0.21 * S, hz);
            chassisPivot.add(hvacPod, hvacGrille);
        }
        makeStrutBetween('roof_conduit_l', [0.56 * S, L.roofY + 0.04 * S, -L.bodyLen * 0.34], [0.56 * S, L.roofY + 0.04 * S, L.bodyLen * 0.34], 0.026 * S, matSteel, { parent: chassisPivot });
        makeStrutBetween('roof_conduit_r', [-0.56 * S, L.roofY + 0.04 * S, -L.bodyLen * 0.34], [-0.56 * S, L.roofY + 0.04 * S, L.bodyLen * 0.34], 0.026 * S, matSteel, { parent: chassisPivot });
    }

    // Asymmetric rooftop shark-fin radio antenna (-X) & telemetry beacon pod (+X)
    const finAntenna = makeMesh('roof_shark_antenna', bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.18 * S, 0.28 * S, 0.015 * S, 1, 2.4, { taper: 0.52 })), matTrim);
    finAntenna.position.set(-0.28 * S, L.roofY + 0.09 * S, L.bodyLen * 0.40);
    const roofBeacon = makeMesh('roof_sensor_pod', makeRoundedBox(0.24 * S, 0.10 * S, 0.32 * S, 0.025 * S, 1, 2.4), matDarkIron);
    roofBeacon.position.set(0.32 * S, L.roofY + 0.05 * S, -L.bodyLen * 0.40);
    const roofHatch = makeMesh('roof_emergency_hatch', makeRecessedPanel(0.64 * S, 0.06 * S, 0.64 * S, 0.05 * S, 0.025 * S, 0.010 * S, { upAxis: '+y' }), matRoof);
    roofHatch.position.set(0, L.roofY + 0.03 * S, 0);
    chassisPivot.add(finAntenna, roofBeacon, roofHatch);

    // Side Livery Decals (512px) on Forward Flanks
    mountSurfaceDecal('side_livery_l', lowerChassisMesh, decalLivery, [1.28 * S, 0.42 * S], {
        face: '+x', surfaceOffset: 0.008, offsetUV: [-(L.doorHalfW + 0.72 * S), 0.14 * S], conformToSurface: false, parent: chassisPivot
    });
    mountSurfaceDecal('side_livery_r', lowerChassisMesh, decalLivery, [1.28 * S, 0.42 * S], {
        face: '-x', surfaceOffset: 0.008, offsetUV: [L.doorHalfW + 0.72 * S, 0.14 * S], conformToSurface: false, parent: chassisPivot
    });

    // 8. Driver Socket & Physics Collider
    addSocket('driver_seat', chassisPivot, [0, L.floorY + 0.42 * S, L.driverZ], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_monorail_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}