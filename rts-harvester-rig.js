// Asset: rts_harvester_rig | Pack: construction | OpenPoly3D V1.0 Recipe
// Heavy RTS resource harvester with articulated front auger scoop, rear tilting ore hopper,
// coupled telescoping hydraulics, cab-over armored greenhouse, and 4x4/6x6 heavy drive.

export const meta = {
    id: 'rts_harvester_rig',
    name: 'RTS Harvester Rig',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'resource_harvester', 'openable_doors', 'articulated_scoop', 'tilting_hopper'],
    sceneTags: ['rts', 'harvester', 'mining', 'vehicle', 'heavy_rig', 'industrial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'guild_ochre', options: ['guild_ochre', 'vanguard_olive', 'cobalt_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.56, min: 4.16, max: 4.96, step: 0.2 },
        axleCount: { type: 'select', group: 'structure', default: '6x6', options: ['4x4', '6x6'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Guild 6x6 Harvester', values: { colorway: 'guild_ochre', accentColor: '', chassisLength: 4.56, axleCount: '6x6', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4x4 Scout', values: { colorway: 'vanguard_olive', accentColor: '', chassisLength: 4.16, axleCount: '4x4', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand 6x6 Unloading', values: { colorway: 'guild_ochre', accentColor: '#FF9E2C', chassisLength: 4.96, axleCount: '6x6', openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Foundry', values: { colorway: 'cobalt_foundry', accentColor: '#00E5FF', chassisLength: 4.76, axleCount: '6x6', openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard 4x4 Active', values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', chassisLength: 4.36, axleCount: '4x4', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_ore_refinery', 'rts_crystal_deposit', 'rts_mobile_radar_van', 'rts_mining_engineer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['guild_ochre', 'vanguard_olive', 'cobalt_foundry'], 'guild_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.16, 4.96, 4.56);
    const axleCount = pick(options.axleCount, ['4x4', '6x6'], '6x6');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        guild_ochre: { body: '#D99426', hopper: '#C47E1E', trim: '#2A3038', rim: '#8C96A2', caliper: '#E63946', ore: '#00E5FF', light: '#FF9E2C' },
        vanguard_olive: { body: '#556B45', hopper: '#455838', trim: '#252B26', rim: '#8B9186', caliper: '#FF9E2C', ore: '#4CFF6A', light: '#FF9E2C' },
        cobalt_foundry: { body: '#355C8C', hopper: '#2A4A72', trim: '#212730', rim: '#A8B6C8', caliper: '#00E5FF', ore: '#00E5FF', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.guild_ochre;
    const lightHex = resolveHex(accentColor, pal.light);
    const oreHex = resolveHex(accentColor, pal.ore);

    const len = chassisLength * S;
    const rWheelVal = 0.44 * S;
    const frontAxleZVal = len * 0.345;
    const rearAxleZVal = -len * 0.355;
    const midAxleZVal = -len * 0.105;
    const doorFrontZVal = frontAxleZVal - (rWheelVal + 0.08 * S);
    const doorRearZVal = Math.max(midAxleZVal + rWheelVal + 0.08 * S, doorFrontZVal - 0.82 * S);
    const cabRearZVal = doorRearZVal - 0.18 * S;
    const hopperHingeZVal = -len * 0.44;
    const hopperLenVal = Math.max(1.45 * S, cabRearZVal - hopperHingeZVal - 0.14 * S);

    const L = strictLayout({
        S,
        length: len,
        width: 2.14 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.14 * S,
        roofY: 1.92 * S,
        rWheel: rWheelVal,
        tireW: 0.34 * S,
        frontAxleZ: frontAxleZVal,
        midAxleZ: midAxleZVal,
        rearAxleZ: rearAxleZVal,
        trackHalfW: 0.96 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        cabRearZ: cabRearZVal,
        hopperHingeZ: hopperHingeZVal,
        hopperHingeY: 1.02 * S,
        hopperLen: hopperLenVal,
        hopperW: 1.88 * S,
        hopperH: 0.86 * S,
        boomHingeZ: len * 0.5 - 0.08 * S,
        boomHingeY: 0.68 * S,
        scoopLen: 0.94 * S,
        scoopW: 2.02 * S,
        rAuger: 0.21 * S,
        rExhaust: 0.068 * S,
        isSixWheel: axleCount === '6x6'
    });

    const rl = roleProfile.roughnessLadder;
    const matBody = makeMat('mat_harv_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.30, rl.armorOrPaint), metalness: 0.16,
        hdrClearcoat: 0.42, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matHopper = makeMat('mat_harv_hopper', 'primary_surface', {
        color: pal.hopper, roughness: 0.38, metalness: 0.18,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_harv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_harv_tire', 'secondary_trim', {
        color: '#1E2228', roughness: rl.rubberTire, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_harv_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_harv_rotor', 'metal_hardware', {
        color: '#6B737E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_harv_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_harv_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_harv_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: rl.chromePiston, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_harv_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_harv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: rl.glassCanopy, metalness: 0.15,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_harv_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_harv_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matOre = makeMat('mat_harv_ore', 'emissive_core', {
        color: oreHex, roughness: 0.16, metalness: 0.14,
        emissive: oreHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: oreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: oreHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matSideLivery = makeCanvasDecal('mat_harv_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(16, 18, w - 32, h - 36);
        ctx.fillStyle = '#F5B82E';
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, h - 56);
            ctx.lineTo(x + 24, h - 56);
            ctx.lineTo(x + 48, h - 18);
            ctx.lineTo(x + 24, h - 18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#E8EDF2';
        ctx.lineWidth = 5;
        ctx.strokeRect(22, 24, w - 44, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('HV-09', 42, 92, w * 0.44);
        ctx.fillStyle = '#F5B82E';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('ORE RIG', w - 42, 86, w * 0.40);
    }, { width: 512, height: 192, roughness: 0.48, metalness: 0.12 });

    const matRoofStencil = makeCanvasDecal('mat_harv_roof_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#F5B82E';
        ctx.fillRect(38, 38, w - 76, 42);
        ctx.fillStyle = '#1C2026';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HEAVY HARVESTER', w * 0.5, 69, w - 96);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 110px sans-serif';
        ctx.fillText('09', w * 0.5, h * 0.78, w - 96);
    }, { width: 512, height: 256, roughness: 0.46, metalness: 0.10 });

    const matGauge = makeCanvasDecal('mat_harv_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#191E24';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 12;
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, Math.PI * 0.75, Math.PI * 1.95);
        ctx.stroke();
        ctx.strokeStyle = '#FF3B4E';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, Math.PI * 1.95, Math.PI * 2.25);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.52, r * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.guild_ochre;
        const lx = rHex(applied.accentColor, p.light);
        const ox = rHex(applied.accentColor, p.ore);
        if (matByName.mat_harv_body) matByName.mat_harv_body.color.set(p.body);
        if (matByName.mat_harv_hopper) matByName.mat_harv_hopper.color.set(p.hopper);
        if (matByName.mat_harv_trim) matByName.mat_harv_trim.color.set(p.trim);
        if (matByName.mat_harv_rim) matByName.mat_harv_rim.color.set(p.rim);
        if (matByName.mat_harv_caliper) matByName.mat_harv_caliper.color.set(p.caliper);
        if (matByName.mat_harv_light) {
            matByName.mat_harv_light.color.set(lx);
            setDayEmissive(matByName.mat_harv_light, lx, 0.32);
            setNightEmissive(matByName.mat_harv_light, lx, 1.55);
        }
        if (matByName.mat_harv_ore) {
            matByName.mat_harv_ore.color.set(ox);
            setDayEmissive(matByName.mat_harv_ore, ox, 0.28);
            setNightEmissive(matByName.mat_harv_ore, ox, 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axlesSpec = L.isSixWheel
        ? [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
        : [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.04 * S,
        hoodLength: Math.max(0.85 * S, L.length * 0.5 - L.doorFrontZ),
        trunkLength: Math.max(1.25 * S, L.doorRearZ + L.length * 0.5),
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.18 * S },
        axles: axlesSpec
    });
    const lowerChassisMesh = markNamedPart(makeMesh('harvester_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_armored_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.22 * S, 0.025 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.03 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.54, 0.34 * S, 0.09 * S, 0.028 * S, 0.048 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.52 * S, L.length * 0.5 - 0.01 * S);
    const rearBumper = makeMesh('rear_heavy_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.22 * S, 0.22 * S, 0.024 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.02 * S);
    const rearRadiator = makeMesh('rear_exhaust_grille', makeRecessedPanel(L.width * 0.56, 0.28 * S, 0.08 * S, 0.024 * S, 0.04 * S, 0.008 * S), matTrim);
    rearRadiator.rotation.y = Math.PI;
    rearRadiator.position.set(0, L.groundClearance + 0.46 * S, -L.length * 0.5 + 0.01 * S);
    chassisPivot.add(frontBumper, frontGrille, rearBumper, rearRadiator);

    const cabBulkhead = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.80 * S, 0.20 * S, 0.025 * S, 2, 2.4)), matTrim);
    cabBulkhead.position.set(0, L.beltlineY + 0.38 * S, L.cabRearZ - 0.04 * S);
    chassisPivot.add(cabBulkhead);

    const gh = buildVehicleGreenhouse('harvester_cab_gh', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.45,
        roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.22 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.06 * S,
        roofThick: 0.095 * S,
        pillarRadius: 0.048 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.18 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        const stepBar = makeMesh(`cab_step_${side}`, makeRoundedBox(0.14 * S, 0.05 * S, 0.56 * S, 0.01 * S, 1, 2.5), matSteel);
        stepBar.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.06 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepBar);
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

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.74 * S, L.beltlineY - 0.24 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.095 * S, 0.028 * S, 0.01 * S, 1, 2.8), matLight, false);
        hlLens.position.set(sgn * 0.74 * S, L.beltlineY - 0.24 * S, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.beltlineY - 0.26 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.23 * S, 0.08 * S, 0.026 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.74 * S, L.beltlineY - 0.26 * S, -L.length * 0.5 - 0.016 * S);

        const roofPod = makeMesh(`roof_floodlight_${tag}`, makeRoundedBox(0.18 * S, 0.11 * S, 0.12 * S, 0.018 * S, 1, 2.4), matTrim);
        roofPod.position.set(sgn * 0.54 * S, L.roofY + 0.08 * S, L.doorFrontZ - 0.28 * S);
        const roofLens = makeMesh(`roof_flood_lens_${tag}`, makeRoundedBox(0.13 * S, 0.065 * S, 0.024 * S, 0.008 * S, 1, 2.8), matLight, false);
        roofLens.position.set(sgn * 0.54 * S, L.roofY + 0.08 * S, L.doorFrontZ - 0.215 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, roofPod, roofLens);
    }

    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.68 * S, 0.065 * S, 0.20 * S, 0.016 * S, 2, 2.4), matTrim);
    beaconBase.position.set(0, L.roofY + 0.055 * S, L.doorFrontZ - 0.34 * S);
    const beaconBar = makeMesh('roof_beacon_bar', makeRoundedBox(0.58 * S, 0.085 * S, 0.15 * S, 0.02 * S, 2, 2.5), matLight, false);
    beaconBar.position.set(0, L.roofY + 0.115 * S, L.doorFrontZ - 0.34 * S);
    chassisPivot.add(beaconBase, beaconBar);

    mountSurfaceDecal('roof_unit_stencil', gh.roofMesh, matRoofStencil, [0.92 * S, 0.46 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, 0.16 * S], conformToSurface: 'auto'
    });

    // Hero Asymmetry 1 (+X Left): Tall industrial vertical exhaust stack & auxiliary hydraulic tank with pressure gauge
    const exhGeo = makeLatheProfile([
        [0, 0], [L.rExhaust * 1.35, 0], [L.rExhaust * 1.35, 0.12 * S],
        [L.rExhaust, 0.16 * S], [L.rExhaust, 1.08 * S],
        [L.rExhaust * 1.25, 1.18 * S], [L.rExhaust * 1.15, 1.24 * S], [0, 1.24 * S]
    ], 12);
    const exhStack = markNamedPart(makeMesh('exhaust_stack_l', exhGeo, matChrome));
    exhStack.position.set(L.width * 0.45 + 0.04 * S, L.beltlineY - 0.08 * S, L.cabRearZ - 0.02 * S);
    const exhShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.18 * S, 0.68 * S, 0.18 * S, 0.03 * S, 2, 2.3), matTrim);
    exhShield.position.set(L.width * 0.45 + 0.05 * S, L.beltlineY + 0.40 * S, L.cabRearZ - 0.02 * S);
    chassisPivot.add(exhStack, exhShield);
    exhGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, -0.24 * S], [0.16 * S, -0.24 * S], [0.18 * S, -0.18 * S],
        [0.18 * S, 0.18 * S], [0.16 * S, 0.24 * S], [0, 0.24 * S]
    ], 14);
    tankGeo.rotateX(Math.PI * 0.5);
    const auxTank = makeMesh('hydraulic_reservoir_tank_l', tankGeo, matSteel);
    auxTank.position.set(L.width * 0.5 + 0.08 * S, L.groundClearance + 0.46 * S, L.cabRearZ - 0.14 * S);
    const gaugeCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S], [0, 0.035 * S]], 16);
    gaugeCapGeo.rotateZ(-Math.PI * 0.5);
    const gaugeCap = makeMesh('hydraulic_gauge_bezel', gaugeCapGeo, matBrass);
    gaugeCap.position.set(L.width * 0.5 + 0.24 * S, L.groundClearance + 0.48 * S, L.cabRearZ - 0.14 * S);
    chassisPivot.add(auxTank, gaugeCap);
    tankGeo.dispose();
    gaugeCapGeo.dispose();

    mountSurfaceDecal('hydraulic_gauge_face', gaugeCap, matGauge, [0.16 * S, 0.16 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false
    });

    // Hero Asymmetry 2 (-X Right Cab Roof): Rotating Ore Scanner Radar Dish
    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [-0.52 * S, L.roofY + 0.04 * S, L.cabRearZ + 0.22 * S], {
        role: 'scanner_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const radarMast = makeMesh('radar_mast', makeRoundedBox(0.11 * S, 0.28 * S, 0.11 * S, 0.02 * S, 1, 2.4), matTrim);
    radarMast.position.set(0, 0.14 * S, 0);
    const radarDishGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0.015 * S], [0.22 * S, 0.065 * S], [0.24 * S, 0.085 * S],
        [0.21 * S, 0.092 * S], [0.08 * S, 0.04 * S], [0, 0.025 * S]
    ], 14);
    radarDishGeo.rotateX(Math.PI * 0.36);
    const radarDish = makeMesh('radar_dish', radarDishGeo, matSteel);
    radarDish.position.set(0, 0.31 * S, 0.02 * S);
    const radarFeed = makeMesh('radar_emitter_tip', makeRoundedBox(0.05 * S, 0.05 * S, 0.11 * S, 0.012 * S, 1, 2.6), matLight, false);
    radarFeed.position.set(0, 0.34 * S, 0.11 * S);
    radarPivot.add(radarMast, radarDish, radarFeed);
    radarDishGeo.dispose();

    // Front Articulated Harvester Scoop & Rotary Ore Auger (boom_pivot -> boom_offset -> auger_pivot)
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.boomHingeY, L.boomHingeZ], {
        role: 'harvester_boom', axes: ['x'], limitsDeg: { x: [-28, 12] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-openAmount * 0.32, 0, 0] });

    const scoopCrossBar = makeMesh('scoop_cross_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.scoopW * 0.96, 0.18 * S, 0.22 * S, 0.022 * S, 2, 2.4)), matTrim);
    scoopCrossBar.position.set(0, 0.02 * S, 0.14 * S);
    const scoopChute = makeMesh('scoop_intake_chute', bakeConvexEdgeHighlight(makeRoundedBox(L.scoopW * 0.76, 0.24 * S, L.scoopLen * 0.72, 0.024 * S, 2, 2.4)), matSteel);
    scoopChute.position.set(0, -0.18 * S, L.scoopLen * 0.42);
    scoopChute.rotation.x = 0.22;
    const scoopBlade = makeMesh('scoop_cutting_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.scoopW * 0.94, 0.075 * S, 0.34 * S, 0.014 * S, 2, 2.5)), matSteel);
    scoopBlade.position.set(0, -0.34 * S, L.scoopLen * 0.86);
    boomOffset.add(scoopCrossBar, scoopChute, scoopBlade);

    const cheekPts = [
        [-0.08 * S, -0.26 * S], [L.scoopLen * 0.98, -0.38 * S],
        [L.scoopLen * 1.02, -0.06 * S], [L.scoopLen * 0.48, 0.26 * S], [-0.08 * S, 0.20 * S]
    ];
    const cheekGeo = makeBeveledExtrude(cheekPts, 0.11 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`scoop_cheek_${tag}`, cheekGeo, matBody);
        cheek.position.set(sgn * (L.scoopW * 0.46), 0, 0);
        const lug = makeMesh(`scoop_piston_lug_${tag}`, makeRoundedBox(0.10 * S, 0.14 * S, 0.14 * S, 0.018 * S, 1, 2.4), matBrass);
        lug.position.set(sgn * (L.scoopW * 0.38), 0.18 * S, L.scoopLen * 0.44);
        boomOffset.add(cheek, lug);
    }
    cheekGeo.dispose();

    for (let i = -3; i <= 3; i++) {
        const tooth = makeMesh(`scoop_tooth_${i + 4}`, makeRoundedBox(0.08 * S, 0.055 * S, 0.18 * S, 0.01 * S, 1, 2.5), matChrome);
        tooth.position.set(i * 0.26 * S, -0.35 * S, L.scoopLen * 1.04);
        boomOffset.add(tooth);
    }

    const augerPivot = markNamedPart(mountPivotAtLocal('auger_pivot', boomOffset, [0, -0.10 * S, L.scoopLen * 0.72], {
        role: 'auger_spin', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'x' }
    }));
    const augerDrumGeo = makeLatheProfile([
        [0, -L.scoopW * 0.41], [L.rAuger * 0.72, -L.scoopW * 0.41],
        [L.rAuger * 0.72, L.scoopW * 0.41], [0, L.scoopW * 0.41]
    ], 14);
    augerDrumGeo.rotateZ(-Math.PI * 0.5);
    const augerDrum = makeMesh('auger_drum_core', augerDrumGeo, matTrim);
    augerPivot.add(augerDrum);
    augerDrumGeo.dispose();

    const bladeGeo = makeRoundedBox(0.24 * S, 0.12 * S, 0.045 * S, 0.01 * S, 1, 2.4);
    for (let i = 0; i < 12; i++) {
        const u = (i / 11) - 0.5;
        const ang = i * 1.05;
        const fin = makeMesh(`auger_tooth_fin_${i + 1}`, bladeGeo, matSteel);
        fin.position.set(u * L.scoopW * 0.74, Math.cos(ang) * L.rAuger * 0.85, Math.sin(ang) * L.rAuger * 0.85);
        fin.rotation.x = ang;
        fin.rotation.y = 0.35;
        augerPivot.add(fin);
    }
    bladeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `boom_lift_piston_${tag}`,
            chassisPivot, [sgn * (L.scoopW * 0.38), L.beltlineY + 0.02 * S, L.length * 0.5 - 0.14 * S],
            boomOffset, [sgn * (L.scoopW * 0.38), 0.18 * S, L.scoopLen * 0.44],
            [0.048 * S, 0.028 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 1.9 }
        );
    }

    // Rear Tilting Armored Ore Hopper & Glowing Crystal Load (hopper_pivot -> hopper_offset)
    const hopperPivot = markNamedPart(mountPivotAtLocal('hopper_pivot', chassisPivot, [0, L.hopperHingeY, L.hopperHingeZ], {
        role: 'hopper_dump', axes: ['x'], limitsDeg: { x: [-38, 0] }
    }));
    const hopperOffset = makeOffsetGroup(hopperPivot, 'hopper_offset', { rot: [-openAmount * 0.38, 0, 0] });

    const hopperFloor = makeMesh('hopper_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW, 0.16 * S, L.hopperLen, 0.022 * S, 2, 2.4)), matTrim);
    hopperFloor.position.set(0, 0.08 * S, L.hopperLen * 0.5 - 0.06 * S);
    const hopperFrontWall = makeMesh('hopper_front_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW, L.hopperH, 0.14 * S, 0.022 * S, 2, 2.4)), matHopper);
    hopperFrontWall.position.set(0, L.hopperH * 0.5 + 0.12 * S, L.hopperLen - 0.13 * S);
    const hopperTailgate = makeMesh('hopper_rear_tailgate', bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW * 0.94, L.hopperH * 0.72, 0.12 * S, 0.02 * S, 2, 2.4)), matTrim);
    hopperTailgate.position.set(0, L.hopperH * 0.42 + 0.12 * S, -0.02 * S);
    hopperTailgate.rotation.x = -0.18;
    hopperOffset.add(hopperFloor, hopperFrontWall, hopperTailgate);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`hopper_side_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.hopperH, L.hopperLen, 0.022 * S, 2, 2.4)), matHopper);
        sideWall.position.set(sgn * (L.hopperW * 0.5 - 0.07 * S), L.hopperH * 0.5 + 0.12 * S, L.hopperLen * 0.5 - 0.06 * S);
        const topRail = makeMesh(`hopper_top_rail_${tag}`, makeRoundedBox(0.17 * S, 0.09 * S, L.hopperLen + 0.06 * S, 0.018 * S, 2, 2.4), matTrim);
        topRail.position.set(sgn * (L.hopperW * 0.5 - 0.07 * S), L.hopperH + 0.15 * S, L.hopperLen * 0.5 - 0.06 * S);
        hopperOffset.add(sideWall, topRail);

        mountSurfaceDecal(`hopper_livery_${tag}`, sideWall, matSideLivery, [Math.min(1.24 * S, L.hopperLen * 0.72), 0.46 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: false
        });

        for (let r = 0; r < 3; r++) {
            const zRib = 0.24 * S + r * (L.hopperLen - 0.56 * S) * 0.5;
            const rib = makeMesh(`hopper_rib_${tag}_${r + 1}`, makeRoundedBox(0.06 * S, L.hopperH * 0.86, 0.09 * S, 0.012 * S, 1, 2.4), matSteel);
            rib.position.set(sgn * (L.hopperW * 0.5 + 0.01 * S), L.hopperH * 0.5 + 0.12 * S, zRib);
            hopperOffset.add(rib);
        }

        buildTelescopingPiston(
            `hopper_dump_piston_${tag}`,
            chassisPivot, [sgn * 0.56 * S, L.groundClearance + 0.36 * S, L.hopperHingeZ + L.hopperLen * 0.56],
            hopperOffset, [sgn * 0.56 * S, 0.08 * S, L.hopperLen * 0.68],
            [0.052 * S, 0.032 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.1 }
        );
    }

    const oreMound = makeMesh('hopper_ore_base_mound', makeFaceted(makeSmoothBlob(0.54 * S, {
        wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.4,
        scaleX: (L.hopperW * 0.42) / (0.54 * S), scaleY: 0.55, scaleZ: (L.hopperLen * 0.40) / (0.54 * S), seed: 19
    })), matTrim);
    oreMound.position.set(0, L.hopperH * 0.62 + 0.14 * S, L.hopperLen * 0.48 - 0.06 * S);
    hopperOffset.add(oreMound);

    for (let c = 0; c < 7; c++) {
        const cx = (rand() - 0.5) * L.hopperW * 0.58;
        const cz = (0.22 + rand() * 0.54) * L.hopperLen - 0.06 * S;
        const cRad = (0.14 + rand() * 0.09) * S;
        const crystalGeo = makeFaceted(makeSmoothBlob(cRad, {
            wSeg: 5, hSeg: 4, amp: 0.24, freq: 3.1, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 41 + c * 13
        }));
        const crystal = makeMesh(`ore_crystal_${c + 1}`, crystalGeo, matOre);
        crystal.position.set(cx, L.hopperH * 0.82 + 0.16 * S, cz);
        crystal.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI * 2, (rand() - 0.5) * 0.6);
        hopperOffset.add(crystal);
    }

    // Heavy Off-Road Wheels, Axles & Fender Flares (4x4 or 6x6)
    const wheelAxles = L.isSixWheel
        ? [['f', L.frontAxleZ, true], ['m', L.midAxleZ, false], ['r', L.rearAxleZ, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.06 * S, 0.045 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of wheelAxles) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] }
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

    // Standard Strongly-Bound Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.40 * S, L.groundClearance + 0.44 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', boomOffset, [0, -0.22 * S, L.scoopLen * 0.96], [0, 0, 0], { accepts: ['vfx_impact', 'pickup'] });
    addSocket('cargo_slot_1', hopperOffset, [0, L.hopperH + 0.16 * S, L.hopperLen * 0.48 - 0.06 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('thruster_fx', chassisPivot, [L.width * 0.45 + 0.04 * S, L.beltlineY + 1.18 * S, L.cabRearZ - 0.02 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([lowerChassisMesh, gh.group], { name: 'col_harvester_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(boomOffset, { name: 'col_harvester_scoop', type: 'box', parentNode: boomOffset, layer: 'vehicle' });
    addAutoCollider(hopperOffset, { name: 'col_harvester_hopper', type: 'box', parentNode: hopperOffset, layer: 'vehicle' });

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