// Asset: rts_mobile_base | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// 6x6 Armored Mobile Construction & Command Vehicle with deployable stabilizers,
// rotating radar array, glowing reactor core, and elevated twin-autocannon turret.

export const meta = {
    id: 'rts_mobile_base',
    name: 'RTS Mobile Base',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'deployable_base', 'turret_defense'],
    sceneTags: ['vehicle', 'military', 'rts', 'mobile_base', 'mcv', 'armored', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_olive', options: ['vanguard_olive', 'arctic_command', 'desert_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.0, step: 0.3 },
        hasDefenseTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard MCV', values: { colorway: 'vanguard_olive', accentColor: '', chassisLength: 5.4, hasDefenseTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Recon Carrier', values: { colorway: 'desert_siege', accentColor: '', chassisLength: 4.8, hasDefenseTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Deployed Siege HQ', values: { colorway: 'vanguard_olive', accentColor: '', chassisLength: 6.0, hasDefenseTurret: true, openAmount: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Command', values: { colorway: 'arctic_command', accentColor: '#00E5FF', chassisLength: 5.4, hasDefenseTurret: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Logistics Rig', values: { colorway: 'desert_siege', accentColor: '#FF9E2C', chassisLength: 5.1, hasDefenseTurret: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_supply_harvester', 'rts_radar_relay_truck', 'rts_armored_apc', 'rts_field_repair_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_olive', 'arctic_command', 'desert_siege'], 'vanguard_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.8, 6.0, 5.4);
    const hasDefenseTurret = options.hasDefenseTurret !== undefined ? Boolean(options.hasDefenseTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasDefenseTurret, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_olive: { armor: '#4F6347', secondary: '#2E343B', trim: '#22262C', rim: '#8F9AA6', accent: '#D4A24C', light: '#00E5FF', stripe: '#E8B63A' },
        arctic_command: { armor: '#DCE5EE', secondary: '#415061', trim: '#232B34', rim: '#B4C0CC', accent: '#2F6FD6', light: '#00E5FF', stripe: '#2F6FD6' },
        desert_siege: { armor: '#C9AE82', secondary: '#52473A', trim: '#2B2620', rim: '#9C8D79', accent: '#C95B3B', light: '#FF9E2C', stripe: '#C95B3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_olive;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = chassisLength * S;
    const rWheel = 0.42 * S;
    const frontAxleZ = len * 0.33;
    const midAxleZ = -len * 0.14;
    const rearAxleZ = -len * 0.35;
    const doorFrontZ = frontAxleZ - rWheel - 0.14 * S;
    const doorRearZ = doorFrontZ - 0.86 * S;
    const cabRearBotZ = doorRearZ - 0.14 * S;
    const deckFrontZ = cabRearBotZ - 0.04 * S;
    const deckRearZ = -len * 0.46;
    const beltlineY = 1.16 * S;
    const deckTopY = beltlineY + 0.62 * S;

    const L = strictLayout({
        S,
        length: len,
        width: 2.48 * S,
        groundClearance: 0.28 * S,
        beltlineY,
        roofY: beltlineY + 0.72 * S,
        deckTopY,
        rWheel,
        tireW: 0.32 * S,
        frontAxleZ,
        midAxleZ,
        rearAxleZ,
        trackHalfW: 1.08 * S,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.44 * S,
        cabRearBotZ,
        deckFrontZ,
        deckRearZ,
        deckLen: deckFrontZ - deckRearZ,
        deckCenterZ: (deckFrontZ + deckRearZ) * 0.5,
        deckW: 2.26 * S,
        turretZ: deckRearZ + (deckFrontZ - deckRearZ) * 0.34,
        radarZ: deckFrontZ - 0.34 * S,
        rCore: 0.22 * S,
        rRadar: 0.34 * S,
        rBarrel: 0.036 * S,
        rDrum: 0.13 * S,
        hasDefenseTurret
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const bevSeg = roleProfile.bevelSegments || 2;
    const rLadder = roleProfile.roughnessLadder || { armorOrPaint: 0.42, innerFrame: 0.74, chromePiston: 0.22, rubberTire: 0.88, glassCanopy: 0.10 };

    const matArmor = makeMat('mat_mcv_armor', 'primary_surface', {
        color: pal.armor, roughness: Math.max(0.36, rLadder.armorOrPaint), metalness: 0.18,
        hdrClearcoat: 0.32, microKind: 'panel_lines'
    });
    const matSecondary = makeMat('mat_mcv_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.58, metalness: 0.24, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_mcv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_mcv_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_mcv_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_mcv_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_mcv_caliper', 'primary_surface', {
        color: pal.accent, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_mcv_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_mcv_brass', 'metal_hardware', {
        color: pal.accent, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_mcv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.54,
        side: THREE.FrontSide, depthWrite: false
    });
    const matCoreGlow = makeMat('mat_mcv_glow', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_mcv_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_mcv_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(24, 34, w - 48, 22);
        ctx.fillStyle = '#1C2026';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(40 + i * 76, 34);
            ctx.lineTo(68 + i * 76, 34);
            ctx.lineTo(52 + i * 76, 56);
            ctx.lineTo(24 + i * 76, 56);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MCV-01', 36, 134, 320);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('MOBILE COMMAND HQ', 38, 198, 360);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 8;
        ctx.strokeRect(384, 86, 94, 94);
        ctx.beginPath();
        ctx.moveTo(431, 102);
        ctx.lineTo(462, 162);
        ctx.lineTo(400, 162);
        ctx.closePath();
        ctx.fillStyle = pal.stripe;
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08 });

    const matRoofStencil = makeCanvasDecal('mat_mcv_roof_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.setLineDash([28, 18]);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 160px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H', cx, cy + 6, 220);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.52, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_olive;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_mcv_armor) matByName.mat_mcv_armor.color.set(p.armor);
        if (matByName.mat_mcv_secondary) matByName.mat_mcv_secondary.color.set(p.secondary);
        if (matByName.mat_mcv_trim) matByName.mat_mcv_trim.color.set(p.trim);
        if (matByName.mat_mcv_rim) matByName.mat_mcv_rim.color.set(p.rim);
        if (matByName.mat_mcv_caliper) matByName.mat_mcv_caliper.color.set(p.accent);
        if (matByName.mat_mcv_brass) matByName.mat_mcv_brass.color.set(p.accent);
        if (matByName.mat_mcv_glow) {
            matByName.mat_mcv_glow.color.set(lx);
            setDayEmissive(matByName.mat_mcv_glow, lx, 0.35);
            setNightEmissive(matByName.mat_mcv_glow, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S, hoodLength: 0.58 * S, trunkSlopeDrop: 0.02 * S, trunkLength: 0.24 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('mcv_lower_chassis', chassisGeo, matArmor));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_ram_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.28 * S, 0.32 * S, 0.03 * S, bevSeg, smoothVal)), matSecondary);
    frontBumper.position.set(0, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.04 * S);
    const frontSkid = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.16 * S, 0.22 * S, 0.02 * S, bevSeg, smoothVal)), matSteel);
    frontSkid.rotation.x = 0.42;
    frontSkid.position.set(0, L.groundClearance + 0.04 * S, L.length * 0.5 + 0.08 * S);
    const frontGrille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.58, 0.34 * S, 0.10 * S, 0.032 * S, 0.05 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.54 * S, L.length * 0.5 - 0.01 * S);
    const rearBumper = makeMesh('rear_heavy_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.24 * S, 0.24 * S, 0.025 * S, bevSeg, smoothVal)), matSecondary);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.02 * S);
    chassisPivot.add(frontBumper, frontSkid, frontGrille, rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hook = makeMesh(`front_tow_hook_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.11 * S, 0.16 * S, 0.016 * S, 1, 2.4)), matBrass);
        hook.position.set(sgn * 0.62 * S, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.20 * S);
        const hlY = L.beltlineY - 0.26 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.16 * S, 0.08 * S, 0.024 * S, 0.04 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.84 * S, hlY, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.09 * S, 0.03 * S, 0.01 * S, 1, 2.6), matCoreGlow, false);
        hlLens.position.set(sgn * 0.84 * S, hlY, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.34 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.86 * S, L.beltlineY - 0.22 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.26 * S, 0.08 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.86 * S, L.beltlineY - 0.22 * S, -L.length * 0.5 - 0.016 * S);

        const sideSkirt = makeMesh(`armor_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.26 * S, L.deckLen * 0.62, 0.018 * S, 1, 2.4)), matSecondary);
        sideSkirt.position.set(sgn * (L.width * 0.5 + 0.02 * S), L.beltlineY - 0.14 * S, L.deckCenterZ);
        chassisPivot.add(hook, hlBezel, hlLens, tlBezel, tlLens, sideSkirt);
    }

    const gh = buildVehicleGreenhouse('mcv_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.cabRearBotZ, rearTopZ: L.cabRearBotZ + 0.08 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matArmor, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matArmor, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matSecondary, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S, hudColor: lightHex
    }, { trim: matTrim });

    const roofVisor = makeMesh('cab_armored_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.07 * S, 0.26 * S, 0.016 * S, 1, 2.4)), matSecondary);
    roofVisor.rotation.x = 0.22;
    roofVisor.position.set(0, L.roofY + 0.02 * S, L.doorFrontZ - 0.14 * S);
    const roofBeaconBar = makeMesh('cab_roof_beacon_bar', makeRoundedBox(0.92 * S, 0.075 * S, 0.16 * S, 0.018 * S, 1, 2.5), matTrim);
    roofBeaconBar.position.set(0, L.roofY + 0.048 * S, (L.doorFrontZ + L.cabRearBotZ) * 0.5);
    const roofBeaconLens = makeMesh('cab_roof_beacon_lens', makeRoundedBox(0.64 * S, 0.048 * S, 0.10 * S, 0.012 * S, 1, 2.5), matCoreGlow, false);
    roofBeaconLens.position.set(0, L.roofY + 0.068 * S, (L.doorFrontZ + L.cabRearBotZ) * 0.5);
    chassisPivot.add(roofVisor, roofBeaconBar, roofBeaconLens);

    const deckH = L.deckTopY - L.beltlineY + 0.06 * S;
    const deckBody = markNamedPart(makeMesh('command_module_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, deckH, L.deckLen, 0.06 * S, bevSeg, smoothVal, 0.94)), matArmor));
    deckBody.position.set(0, L.beltlineY + deckH * 0.5 - 0.03 * S, L.deckCenterZ);
    chassisPivot.add(deckBody);

    const roofPadH = 0.07 * S;
    const roofPad = makeMesh('command_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.88, roofPadH, L.deckLen * 0.90, 0.024 * S, 1, 2.4)), matSecondary);
    roofPad.position.set(0, L.deckTopY + roofPadH * 0.5 - 0.01 * S, L.deckCenterZ);
    chassisPivot.add(roofPad);

    const rearHatch = makeMesh('rear_blast_hatch', makeRecessedPanel(1.18 * S, 0.72 * S, 0.12 * S, 0.06 * S, 0.06 * S, 0.014 * S), matSecondary);
    rearHatch.rotation.y = Math.PI;
    rearHatch.position.set(0, L.beltlineY + 0.24 * S, L.deckRearZ - 0.01 * S);
    const rearHatchBar = makeMesh('rear_blast_lockbar', makeRoundedBox(0.76 * S, 0.07 * S, 0.06 * S, 0.014 * S, 1, 2.4), matBrass);
    rearHatchBar.position.set(0, L.beltlineY + 0.24 * S, L.deckRearZ - 0.06 * S);
    chassisPivot.add(rearHatch, rearHatchBar);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.085 * S, 0.08 * S], [0.075 * S, 0.88 * S], [0.095 * S, 0.94 * S], [0, 0.94 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stack = makeMesh(`rear_exhaust_stack_${tag}`, exhaustGeo, matSteel);
        stack.position.set(sgn * (L.deckW * 0.44), L.beltlineY - 0.08 * S, L.deckRearZ - 0.04 * S);
        const vent = makeMesh(`side_intake_louver_${tag}`, makeRecessedPanel(0.10 * S, 0.34 * S, 0.74 * S, 0.03 * S, 0.048 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        vent.position.set(sgn * (L.deckW * 0.5 - 0.01 * S), L.beltlineY + 0.26 * S, L.deckCenterZ - 0.42 * S);
        chassisPivot.add(stack, vent);
    }
    exhaustGeo.dispose();

    const coreHousing = makeMesh('reactor_core_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.22 * S, 0.68 * S, 0.03 * S, 1, 2.4)), matTrim);
    coreHousing.position.set(0, L.deckTopY + 0.14 * S, L.radarZ);
    chassisPivot.add(coreHousing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, L.deckTopY + 0.28 * S, L.radarZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));
    const coreGeo = makeLatheProfile([[0, -0.14 * S], [L.rCore * 0.72, -0.11 * S], [L.rCore, 0], [L.rCore * 0.72, 0.11 * S], [0, 0.14 * S]], 12);
    const coreMesh = makeMesh('reactor_energy_core', coreGeo, matCoreGlow, false);
    const coreCageGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.024 * S, 6, 16);
    const coreCage = makeMesh('reactor_containment_ring', coreCageGeo, matSteel);
    coreCage.rotation.x = Math.PI * 0.5;
    corePivot.add(coreMesh, coreCage);
    coreGeo.dispose();
    coreCageGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`reactor_fin_${i + 1}`, makeRoundedBox(0.05 * S, 0.20 * S, 0.16 * S, 0.01 * S, 1, 2.4), matBrass);
        fin.position.set(Math.sin(ang) * 0.30 * S, L.deckTopY + 0.24 * S, L.radarZ + Math.cos(ang) * 0.30 * S);
        fin.rotation.y = ang;
        chassisPivot.add(fin);
    }

    const radarBaseX = L.deckW * 0.34;
    const radarPedestal = makeMesh('radar_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.26 * S, 0.28 * S, 0.024 * S, 1, 2.4)), matSecondary);
    radarPedestal.position.set(radarBaseX, L.deckTopY + 0.14 * S, L.radarZ + 0.06 * S);
    chassisPivot.add(radarPedestal);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [radarBaseX, L.deckTopY + 0.30 * S, L.radarZ + 0.06 * S], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const dishGeo = makeLatheProfile([[0, 0], [L.rRadar * 0.35, 0.02 * S], [L.rRadar * 0.78, 0.08 * S], [L.rRadar, 0.16 * S], [L.rRadar * 0.94, 0.18 * S], [L.rRadar * 0.30, 0.05 * S], [0, 0.04 * S]], 14);
    dishGeo.rotateX(Math.PI * 0.38);
    const dishMesh = makeMesh('radar_dish', dishGeo, matSteel);
    dishMesh.position.set(0, 0.22 * S, 0.06 * S);
    const dishFeed = makeMesh('radar_feed_horn', makeRoundedBox(0.06 * S, 0.06 * S, 0.22 * S, 0.014 * S, 1, 2.4), matBrass);
    dishFeed.rotation.x = -0.35;
    dishFeed.position.set(0, 0.28 * S, 0.18 * S);
    makeStrutBetween('radar_yoke', [0, -0.02 * S, 0], [0, 0.20 * S, 0.02 * S], 0.042 * S, matTrim, { parent: radarPivot });
    radarPivot.add(dishMesh, dishFeed);
    dishGeo.dispose();

    const mastX = -L.deckW * 0.38;
    const mastZ = L.radarZ + 0.10 * S;
    const mastBox = makeMesh('comms_mast_base', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.32 * S, 0.22 * S, 0.02 * S, 1, 2.4)), matSecondary);
    mastBox.position.set(mastX, L.deckTopY + 0.16 * S, mastZ);
    makeStrutBetween('comms_whip_mast', [mastX, L.deckTopY + 0.26 * S, mastZ], [mastX, L.deckTopY + 1.12 * S, mastZ], [0.026 * S, 0.010 * S], matSteel, { parent: chassisPivot });
    const mastBeacon = makeMesh('comms_mast_beacon', makeRoundedBox(0.06 * S, 0.07 * S, 0.06 * S, 0.015 * S, 1, 2.6), matCoreGlow, false);
    mastBeacon.position.set(mastX, L.deckTopY + 1.14 * S, mastZ);
    chassisPivot.add(mastBox, mastBeacon);

    const outriggerZ = L.deckRearZ + 0.14 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const oPivot = markNamedPart(mountPivotAtLocal(`outrigger_${tag}_pivot`, chassisPivot, [sgn * (L.width * 0.5 - 0.02 * S), L.groundClearance + 0.36 * S, outriggerZ], {
            role: 'stabilizer_leg', order: 'XYZ', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-78, 0] } : { z: [0, 78] }
        }));
        const deployAngle = sgn * (-openAmount * 1.18);
        const oHost = makeOffsetGroup(oPivot, `outrigger_${tag}_offset`, { rot: [0, 0, deployAngle] });
        const oArm = makeMesh(`outrigger_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.62 * S, 0.22 * S, 0.02 * S, 1, 2.4)), matSecondary);
        oArm.position.set(sgn * 0.08 * S, 0.28 * S, 0);
        const oPad = makeMesh(`outrigger_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.09 * S, 0.34 * S, 0.018 * S, 1, 2.4)), matBrass);
        oPad.position.set(sgn * 0.14 * S, 0.58 * S, 0);
        oHost.add(oArm, oPad);
    }

    mountSurfaceDecal('decal_mcv_side_l', deckBody, matSideLivery, [0.96 * S, 0.46 * S], { face: '+x', surfaceOffset: 0.0045, offsetUV: [-0.34 * S, 0.04 * S], conformToSurface: 'auto' });
    mountSurfaceDecal('decal_mcv_side_r', deckBody, matSideLivery, [0.96 * S, 0.46 * S], { face: '-x', surfaceOffset: 0.0045, offsetUV: [0.34 * S, 0.04 * S], conformToSurface: 'auto' });
    if (!L.hasDefenseTurret) {
        mountSurfaceDecal('decal_mcv_roof_pad', roofPad, matRoofStencil, [1.10 * S, 1.10 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.34 * S] });
    }

    if (L.hasDefenseTurret) {
        const turret = buildElevatedTurret(chassisPivot, {
            scale: S, baseY: L.deckTopY + roofPadH - 0.02 * S, turretZ: L.turretZ,
            cockpitRoofY: L.roofY, driverSeatZ: (L.doorFrontZ + L.doorRearZ) * 0.5,
            barrelOffsetZ: 0.16 * S, trunnionHeight: 0.28 * S, cradleHalfW: 0.26 * S, recoilStroke: 0.14 * S
        }, { frame: matSecondary, trim: matTrim, armor: matArmor });

        const receiverW = turret.cradleInnerHalfW * 1.82;
        const receiver = markNamedPart(makeMesh('turret_cannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.26 * S, 0.64 * S, 0.03 * S, bevSeg, smoothVal)), matArmor));
        receiver.position.set(0, 0.04 * S, 0.08 * S);
        const topOptic = makeMesh('turret_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.24 * S, 0.018 * S, 1, 2.4)), matTrim);
        topOptic.position.set(0.08 * S, 0.21 * S, 0.08 * S);
        const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.10 * S, 0.05 * S, 0.03 * S, 0.008 * S, 1, 2.5), matCoreGlow, false);
        opticLens.position.set(0.08 * S, 0.21 * S, 0.20 * S);
        turret.barrelPitch.add(receiver, topOptic, opticLens);

        const drumGeo = makeLatheProfile([[0, -0.10 * S], [L.rDrum, -0.10 * S], [L.rDrum, 0.10 * S], [0, 0.10 * S]], 12);
        drumGeo.rotateZ(-Math.PI * 0.5);
        const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matBrass);
        ammoDrum.position.set(-(receiverW * 0.5 + 0.08 * S), 0.02 * S, -0.04 * S);
        turret.barrelPitch.add(ammoDrum);
        drumGeo.dispose();

        const barrelGeo = makeLatheProfile([[0, 0], [L.rBarrel * 1.25, 0], [L.rBarrel * 1.25, 0.14 * S], [L.rBarrel, 0.16 * S], [L.rBarrel, 0.88 * S], [L.rBarrel * 1.32, 0.90 * S], [L.rBarrel * 1.32, 1.02 * S], [0, 1.02 * S]], 10);
        barrelGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const barrel = makeMesh(`turret_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matSteel);
            barrel.position.set(sgn * 0.10 * S, 0.04 * S, 0.28 * S);
            turret.recoilPivot.add(barrel);
        }
        barrelGeo.dispose();

        addSocket('turret_muzzle', turret.recoilPivot, [0, 0.04 * S, 1.32 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
        addAutoCollider(turret.turretYaw, { name: 'col_defense_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleDefs = [
        ['f', L.frontAxleZ, true],
        ['m', L.midAxleZ, false],
        ['r', L.rearAxleZ, false]
    ];
    for (const [axleTag, zPos, canSteer] of axleDefs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matSecondary);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-28, 28] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.44 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('pintle_mount', chassisPivot, [0, L.roofY + 0.09 * S, L.doorRearZ + 0.14 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_mcv_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_mcv_command_deck', type: 'box', parentNode: chassisPivot,
        center: [0, L.beltlineY + deckH * 0.5, L.deckCenterZ],
        halfExtents: [L.deckW * 0.5, deckH * 0.5, L.deckLen * 0.5],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}