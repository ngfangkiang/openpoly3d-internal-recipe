// Asset: yuri_mastermind_brain_tank | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Tracked psychic brain tank with glass bio-vat, convoluted brain core, articulated blast shutters, and optional Tesla coils.
// Rig: wheeled_vehicle (chassis_pivot -> tracks/road wheels, turret_pivot -> shutters/core_pivot/barrel_pitch_pivot -> recoil_pivot).

export const meta = {
    id: 'yuri_mastermind_brain_tank',
    name: 'Yuri Mastermind Brain Tank',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'psychic_emitter'],
    sceneTags: ['vehicle', 'tank', 'psychic', 'scifi', 'military', 'tracked', 'heavy_tactical_armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'epsilon_violet', options: ['epsilon_violet', 'crimson_dominion', 'iron_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 3.8, min: 3.4, max: 4.2, step: 0.2 },
        hasAmplifierCoils: { type: 'boolean', group: 'structure', default: true },
        domeOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Epsilon Mastermind', values: { colorway: 'epsilon_violet', accentColor: '', hullLength: 3.8, hasAmplifierCoils: true, domeOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Brain Hull', values: { colorway: 'iron_obsidian', accentColor: '', hullLength: 3.4, hasAmplifierCoils: false, domeOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overlord Exposed', values: { colorway: 'epsilon_violet', accentColor: '', hullLength: 4.2, hasAmplifierCoils: true, domeOpen: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Psi Surge', values: { colorway: 'epsilon_violet', accentColor: '#E040FB', hullLength: 4.0, hasAmplifierCoils: true, domeOpen: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Assault', values: { colorway: 'crimson_dominion', accentColor: '#00E5FF', hullLength: 3.6, hasAmplifierCoils: false, domeOpen: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['psychic_dominator_tower', 'lasher_light_tank', 'floating_psi_disc', 'epsilon_initiate_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, markNamedPart,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        buildTrackAssembly, buildVehicleWheel,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['epsilon_violet', 'crimson_dominion', 'iron_obsidian'], 'epsilon_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 3.4, 4.2, 3.8);
    const hasAmplifierCoils = options.hasAmplifierCoils !== undefined ? Boolean(options.hasAmplifierCoils) : true;
    const domeOpen = clamp(options.domeOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasAmplifierCoils, domeOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        epsilon_violet: { armor: '#5B3A7A', trim: '#2A2D36', metal: '#B8C4D0', brass: '#D4A24C', brain: '#E88FA6', psi: '#D500F9', glass: '#8FD3F4' },
        crimson_dominion: { armor: '#7D2838', trim: '#242730', metal: '#C2CCD6', brass: '#D9A74A', brain: '#F098AD', psi: '#00E5FF', glass: '#9CE0FF' },
        iron_obsidian: { armor: '#3D4452', trim: '#1F232B', metal: '#9EA8B5', brass: '#C79646', brain: '#E28BA0', psi: '#FF3B6B', glass: '#84C9EC' }
    };
    const pal = PALETTES[colorway] || PALETTES.epsilon_violet;
    const psiHex = resolveHex(accentColor, pal.psi);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        hullW: 1.56 * S,
        hullHalfW: 0.78 * S,
        groundClearance: 0.30 * S,
        deckY: 1.10 * S,
        rWheel: 0.34 * S,
        beltW: 0.44 * S,
        beltThick: 0.055 * S,
        trackCenterY: 0.395 * S,
        trackX: 1.04 * S,
        trackFrontZ: hullLength * 0.41 * S,
        trackRearZ: -hullLength * 0.41 * S,
        turretBaseY: 1.12 * S,
        turretZ: 0.08 * S,
        rVatCollar: 0.68 * S,
        vatCollarH: 0.24 * S,
        rDome: 0.60 * S,
        domeH: 0.78 * S,
        rBrain: 0.36 * S,
        coilZ: -hullLength * 0.36 * S,
        coilX: 0.62 * S,
        recoilStroke: 0.14 * S
    });

    const matArmor = makeMat('mat_tank_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.22,
        hdrClearcoat: 0.42, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.14,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrackBelt = makeMat('mat_tank_track_belt', 'secondary_trim', {
        color: '#20242B', roughness: 0.90, metalness: 0.04,
        microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTrackPad = makeMat('mat_tank_track_pad', 'metal_hardware', {
        color: '#434A56', roughness: 0.56, metalness: 0.44,
        hdrMetalness: 0.74, aoAxis: 'radial_x'
    });
    const matWheelRim = makeMat('mat_tank_wheel_rim', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.54,
        hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matWheelTire = makeMat('mat_tank_wheel_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02,
        microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrain = makeMat('mat_brain_tissue', 'organic_skin', {
        color: pal.brain, roughness: 0.28, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.22,
        emissive: psiHex, emissiveIntensity: nightMode ? 0.45 : 0.10,
        dayEmissive: psiHex, dayEmissiveIntensity: 0.10,
        nightEmissive: psiHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_vat_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false, renderOrder: 4
    });
    const matPsiCore = makeMat('mat_psi_core', 'emissive_core', {
        color: psiHex, roughness: 0.12, metalness: 0.06,
        emissive: psiHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: psiHex, dayEmissiveIntensity: 0.45,
        nightEmissive: psiHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matHeadlight = makeMat('mat_tank_headlight', 'emissive_core', {
        color: '#FFF2CC', roughness: 0.14, metalness: 0.05,
        emissive: '#FFCC66', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FFCC66', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFCC66', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_tank_taillight', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerMaterialEffect(matPsiCore, { pulseHz: 1.4, pulseAmpRange: [0.65, 1.35] });

    const decalEmblem = makeCanvasDecal('mat_epsilon_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(26, 20, 36, 0.82)';
        ctx.beginPath();
        ctx.roundRect(24, 36, w - 48, h - 72, 28);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 12;
        ctx.stroke();

        ctx.strokeStyle = psiHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.48);
        ctx.quadraticCurveTo(w * 0.50, h * 0.20, w * 0.78, h * 0.48);
        ctx.quadraticCurveTo(w * 0.50, h * 0.76, w * 0.22, h * 0.48);
        ctx.stroke();

        ctx.fillStyle = psiHex;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.48, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181420';
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.48, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI-01', w * 0.50, h * 0.86, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

    const decalVatGauge = makeCanvasDecal('mat_vat_gauge', (ctx, w, h) => {
        ctx.fillStyle = '#141923';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = psiHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 2.1);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.30);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SYNAPSE', w * 0.5, h * 0.78, w * 0.62);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.08,
        dayEmissive: psiHex, dayEmissiveIntensity: 0.15, nightEmissive: psiHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.epsilon_violet;
        const px = rHex(applied.accentColor, p.psi);
        if (matByName.mat_tank_armor) matByName.mat_tank_armor.color.set(p.armor);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.metal);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_brain_tissue) {
            matByName.mat_brain_tissue.color.set(p.brain);
            setDayEmissive(matByName.mat_brain_tissue, px, 0.10);
            setNightEmissive(matByName.mat_brain_tissue, px, 0.45);
        }
        if (matByName.mat_psi_core) {
            matByName.mat_psi_core.color.set(px);
            setDayEmissive(matByName.mat_psi_core, px, 0.45);
            setNightEmissive(matByName.mat_psi_core, px, 1.65);
        }
    });

    // 1. Single-Root Chassis Pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 2. Sculpted Sloped Armored Hull (Profile Extruded along X, u -> +Z, v -> +Y)
    const hHalfL = L.hullLen * 0.5;
    const hullProfile = [
        [-hHalfL + 0.10 * S, L.groundClearance],
        [hHalfL - 0.24 * S, L.groundClearance],
        [hHalfL + 0.04 * S, L.groundClearance + 0.34 * S],
        [hHalfL - 0.42 * S, L.deckY],
        [-hHalfL + 0.18 * S, L.deckY],
        [-hHalfL - 0.04 * S, L.deckY - 0.24 * S],
        [-hHalfL, L.groundClearance + 0.22 * S]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.hullW, 0.032 * S, {
        axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2, smoothBevel: true
    }));
    const hullMesh = markNamedPart(makeMesh('tank_armored_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);

    const upperDeck = makeMesh('hull_upper_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.88, 0.07 * S, L.hullLen * 0.72, 0.018 * S, 2, 2.5)), matTrim);
    upperDeck.position.set(0, L.deckY + 0.025 * S, -0.08 * S);
    chassisPivot.add(upperDeck);

    // Front Glacis Driver Visor, Ram Bumper & Headlights
    const driverHood = makeMesh('driver_visor_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.20 * S, 0.46 * S, 0.028 * S, 2, 2.4)), matArmor);
    driverHood.position.set(0, L.deckY + 0.08 * S, hHalfL - 0.66 * S);
    const driverSlit = makeMesh('driver_visor_slit', makeRoundedBox(0.46 * S, 0.065 * S, 0.06 * S, 0.012 * S, 1, 2.6), matPsiCore, false);
    driverSlit.position.set(0, L.deckY + 0.09 * S, hHalfL - 0.42 * S);
    const frontRam = makeMesh('front_ram_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 1.14, 0.22 * S, 0.24 * S, 0.025 * S, 2, 2.5)), matTrim);
    frontRam.position.set(0, L.groundClearance + 0.24 * S, hHalfL + 0.06 * S);
    frontRam.rotation.x = 0.22;
    chassisPivot.add(driverHood, driverSlit, frontRam);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fang = makeMesh(`front_ram_fang_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.26 * S, 0.34 * S, 0.018 * S, 2, 2.5)), matSteel);
        fang.position.set(sgn * (L.hullHalfW * 0.76), L.groundClearance + 0.20 * S, hHalfL + 0.16 * S);
        fang.rotation.x = 0.35;

        const hlHousing = makeMesh(`headlight_housing_${tag}`, makeRecessedPanel(0.24 * S, 0.16 * S, 0.14 * S, 0.024 * S, 0.04 * S, 0.010 * S), matTrim);
        hlHousing.position.set(sgn * (L.hullHalfW * 0.66), L.deckY - 0.14 * S, hHalfL - 0.12 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.17 * S, 0.095 * S, 0.03 * S, 0.010 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * (L.hullHalfW * 0.66), L.deckY - 0.14 * S, hHalfL - 0.055 * S);

        const tlHousing = makeMesh(`taillight_housing_${tag}`, makeRecessedPanel(0.22 * S, 0.12 * S, 0.08 * S, 0.020 * S, 0.03 * S, 0.008 * S), matTrim);
        tlHousing.rotation.y = Math.PI;
        tlHousing.position.set(sgn * (L.hullHalfW * 0.68), L.deckY - 0.22 * S, -hHalfL - 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * (L.hullHalfW * 0.68), L.deckY - 0.22 * S, -hHalfL - 0.042 * S);
        chassisPivot.add(fang, hlHousing, hlLens, tlHousing, tlLens);
    }

    // Rear Engine Deck Louvers & Twin Exhaust Stacks (Back-3/4 Polish)
    const rearGrille = makeMesh('rear_engine_grille', makeRecessedPanel(0.92 * S, 0.08 * S, 0.56 * S, 0.035 * S, 0.042 * S, 0.010 * S, { upAxis: '+y' }), matTrim);
    rearGrille.position.set(0, L.deckY + 0.045 * S, -hHalfL + 0.58 * S);
    const rearHatch = makeMesh('rear_service_hatch', makeRecessedPanel(0.76 * S, 0.34 * S, 0.09 * S, 0.030 * S, 0.038 * S, 0.010 * S), matTrim);
    rearHatch.rotation.y = Math.PI;
    rearHatch.position.set(0, L.groundClearance + 0.34 * S, -hHalfL - 0.01 * S);
    chassisPivot.add(rearGrille, rearHatch);

    const exhaustProfile = [[0, 0], [0.062 * S, 0], [0.068 * S, 0.06 * S], [0.056 * S, 0.34 * S], [0.066 * S, 0.38 * S], [0.042 * S, 0.38 * S], [0, 0.34 * S]];
    const exhaustGeo = makeLatheProfile(exhaustProfile, 12);
    for (const sgn of [-1, 1]) {
        const stack = makeMesh(`exhaust_stack_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matSteel);
        stack.position.set(sgn * 0.36 * S, L.deckY - 0.02 * S, -hHalfL + 0.24 * S);
        stack.rotation.x = -0.32;
        chassisPivot.add(stack);
    }
    exhaustGeo.dispose();

    // 3. Caterpillar Track Assemblies, Armored Side Skirts & Road Wheels
    const axleZList = [L.trackFrontZ, L.trackFrontZ * 0.34, L.trackRearZ * 0.34, L.trackRearZ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trackGrp = markNamedPart(buildTrackAssembly(
            `track_assembly_${side}`, chassisPivot,
            L.trackFrontZ, L.trackRearZ, L.trackCenterY, L.rWheel,
            L.beltW, L.beltThick, 14, matTrackBelt, matTrackPad
        ));
        trackGrp.position.x = sgn * L.trackX;

        const fender = makeMesh(`track_fender_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.beltW + 0.14 * S, 0.12 * S, L.hullLen * 0.90, 0.024 * S, 2, 2.4)), matArmor);
        fender.position.set(sgn * L.trackX, L.trackCenterY + L.rWheel + L.beltThick + 0.08 * S, 0);
        const skirt = makeMesh(`armored_side_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.34 * S, L.hullLen * 0.80, 0.018 * S, 2, 2.5)), matArmor);
        skirt.position.set(sgn * (L.trackX + L.beltW * 0.5 + 0.045 * S), L.trackCenterY + L.rWheel * 0.62, 0);
        const skirtTrim = makeMesh(`skirt_trim_rail_${side}`, makeRoundedBox(0.05 * S, 0.065 * S, L.hullLen * 0.76, 0.012 * S, 1, 2.5), matBrass);
        skirtTrim.position.set(sgn * (L.trackX + L.beltW * 0.5 + 0.072 * S), L.trackCenterY + L.rWheel * 0.84, 0);
        chassisPivot.add(fender, skirt, skirtTrim);

        mountSurfaceDecal(`decal_emblem_${side}`, skirt, decalEmblem, [0.74 * S, 0.24 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, offsetUV: [0.35 * S * sgn, 0]
        });

        for (let i = 0; i < axleZList.length; i++) {
            const zPos = axleZList[i];
            makeStrutBetween(`axle_bridge_${side}_${i}`, [sgn * (L.hullHalfW - 0.08 * S), L.trackCenterY, zPos], [sgn * L.trackX, L.trackCenterY, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
            const wName = i === 0 ? `wheel_f${side}_pivot` : (i === axleZList.length - 1 ? `wheel_r${side}_pivot` : `wheel_m${i}${side}_pivot`);
            const wPivot = mountPivotAtLocal(wName, chassisPivot, [sgn * L.trackX, L.trackCenterY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`road_wheel_${side}_${i}`, wPivot, {
                scale: S, wheelR: L.rWheel * 0.90, tireW: L.beltW * 0.80, side, spokeCount: 6
            }, { tire: matWheelTire, rim: matWheelRim, rotor: matTrackPad, caliper: matBrass });
        }
    }

    // 4. Hero Asymmetry: Left Psychic Relay Dish Mast (+X) vs Right Capacitor Crate (-X)
    const mastBase = makeMesh('relay_mast_base', makeRoundedBox(0.24 * S, 0.34 * S, 0.24 * S, 0.02 * S, 2, 2.5), matTrim);
    mastBase.position.set(L.hullHalfW + 0.16 * S, L.deckY + 0.02 * S, -hHalfL + 0.58 * S);
    chassisPivot.add(mastBase);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_dish_pivot', chassisPivot, [L.hullHalfW + 0.16 * S, L.deckY + 0.24 * S, -hHalfL + 0.58 * S], {
        role: 'sensor_sweep', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    }));
    const dishProfile = [[0, 0], [0.05 * S, 0], [0.05 * S, 0.10 * S], [0.24 * S, 0.22 * S], [0.22 * S, 0.24 * S], [0.04 * S, 0.14 * S], [0, 0.14 * S]];
    const dishMesh = makeMesh('psi_relay_dish', makeLatheProfile(dishProfile, 14), matSteel);
    dishMesh.rotation.x = Math.PI * 0.38;
    dishMesh.position.set(0, 0.16 * S, 0);
    const dishTip = makeMesh('psi_relay_tip', makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matPsiCore, false);
    dishTip.position.set(0, 0.24 * S, 0.18 * S);
    radarPivot.add(dishMesh, dishTip);

    const capCrate = makeMesh('side_capacitor_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.26 * S, 0.62 * S, 0.024 * S, 2, 2.4)), matTrim);
    capCrate.position.set(-(L.hullHalfW + 0.14 * S), L.deckY - 0.02 * S, -hHalfL + 0.72 * S);
    const capBand = makeMesh('side_capacitor_band', makeRoundedBox(0.28 * S, 0.07 * S, 0.18 * S, 0.012 * S, 1, 2.5), matBrass);
    capBand.position.set(-(L.hullHalfW + 0.14 * S), L.deckY + 0.02 * S, -hHalfL + 0.72 * S);
    chassisPivot.add(capCrate, capBand);

    // 5. Conditional Structure: Twin Rear Psychic Amplifier Tesla Coils
    if (hasAmplifierCoils) {
        const coilProfile = [
            [0, 0], [0.22 * S, 0], [0.22 * S, 0.12 * S], [0.16 * S, 0.18 * S],
            [0.19 * S, 0.26 * S], [0.14 * S, 0.34 * S], [0.18 * S, 0.44 * S],
            [0.13 * S, 0.52 * S], [0.16 * S, 0.60 * S], [0.09 * S, 0.68 * S], [0, 0.70 * S]
        ];
        const coilGeo = makeLatheProfile(coilProfile, 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const coilMesh = markNamedPart(makeMesh(`psi_amplifier_coil_${tag}`, coilGeo, matBrass));
            coilMesh.position.set(sgn * L.coilX, L.deckY + 0.02 * S, L.coilZ);
            coilMesh.rotation.z = -sgn * 0.16;
            coilMesh.rotation.x = -0.14;

            const orb = makeMesh(`psi_coil_orb_${tag}`, makeSmoothBlob(0.11 * S, { wSeg: 12, hSeg: 10, amp: 0.01 }), matPsiCore, false);
            orb.position.set(sgn * (L.coilX + 0.12 * S), L.deckY + 0.76 * S, L.coilZ - 0.10 * S);

            const cablePts = [
                [sgn * L.coilX, L.deckY + 0.12 * S, L.coilZ + 0.08 * S],
                [sgn * (L.coilX * 0.78), L.deckY + 0.18 * S, (L.coilZ + L.turretZ) * 0.5],
                [sgn * (L.rVatCollar * 0.80), L.turretBaseY + 0.10 * S, L.turretZ - L.rVatCollar * 0.55]
            ];
            const cable = makeMesh(`psi_coil_conduit_${tag}`, makeTaperedTube(cablePts, 0.042 * S, 12, 8), matTrim);
            chassisPivot.add(coilMesh, orb, cable);
        }
        coilGeo.dispose();
    }

    // 6. Rotating Psychic Brain Vat Turret (turret_pivot)
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    // Armored Slew Ring & Bio-Vat Collar
    const collarProfile = [
        [0, -0.02 * S], [L.rVatCollar + 0.08 * S, -0.02 * S], [L.rVatCollar + 0.06 * S, 0.10 * S],
        [L.rVatCollar, L.vatCollarH], [L.rDome + 0.02 * S, L.vatCollarH + 0.04 * S],
        [L.rDome - 0.08 * S, L.vatCollarH + 0.02 * S], [0, L.vatCollarH]
    ];
    const collarMesh = markNamedPart(makeMesh('vat_armored_collar', makeLatheProfile(collarProfile, 24), matArmor));
    const brassRing = makeMesh('vat_brass_clamp_ring', new THREE.TorusGeometry(L.rDome + 0.035 * S, 0.036 * S, 8, 24), matBrass);
    brassRing.rotation.x = Math.PI * 0.5;
    brassRing.position.y = L.vatCollarH + 0.02 * S;
    turretPivot.add(collarMesh, brassRing);

    const gaugePod = makeMesh('vat_telemetry_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matTrim);
    gaugePod.position.set(0, L.vatCollarH * 0.58, L.rVatCollar + 0.02 * S);
    turretPivot.add(gaugePod);
    mountSurfaceDecal('decal_vat_telemetry', gaugePod, decalVatGauge, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Sculpted Giant Cerebral Brain inside Vat (Opaque Glossy Bio-Core)
    const brainBaseY = L.vatCollarH + 0.08 * S;
    const brainStem = makeMesh('brain_stem_pedestal', makeLatheProfile([[0, 0], [0.24 * S, 0], [0.18 * S, 0.16 * S], [0.14 * S, 0.26 * S], [0, 0.28 * S]], 12), matTrim);
    brainStem.position.y = L.vatCollarH - 0.02 * S;
    const fluidGlowDisk = makeMesh('vat_biofluid_glow', makeLatheProfile([[0, 0], [L.rDome * 0.84, 0], [L.rDome * 0.84, 0.045 * S], [0, 0.045 * S]], 20), matPsiCore, false);
    fluidGlowDisk.position.y = L.vatCollarH + 0.015 * S;
    turretPivot.add(brainStem, fluidGlowDisk);

    const brainCenterY = brainBaseY + L.rBrain * 0.92;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lobeGeo = makeSmoothBlob(L.rBrain * 0.88, {
            wSeg: 14, hSeg: 12, amp: 0.09, freq: 3.4,
            scaleX: 0.72, scaleY: 0.86, scaleZ: 1.18, seed: sgn > 0 ? 17 : 29
        });
        const lobe = markNamedPart(makeMesh(`brain_hemisphere_${tag}`, lobeGeo, matBrain));
        lobe.position.set(sgn * L.rBrain * 0.44, brainCenterY, -0.02 * S);
        turretPivot.add(lobe);

        // Serpentine Cortical Gyri Convolutions for Unmistakable Brain Silhouette
        const gyriA = [
            [sgn * 0.08 * S, brainCenterY + 0.22 * S, 0.26 * S],
            [sgn * 0.28 * S, brainCenterY + 0.24 * S, 0.14 * S],
            [sgn * 0.34 * S, brainCenterY + 0.12 * S, -0.04 * S],
            [sgn * 0.24 * S, brainCenterY + 0.20 * S, -0.22 * S],
            [sgn * 0.10 * S, brainCenterY + 0.08 * S, -0.32 * S]
        ];
        const gyriB = [
            [sgn * 0.22 * S, brainCenterY + 0.04 * S, 0.30 * S],
            [sgn * 0.38 * S, brainCenterY - 0.02 * S, 0.12 * S],
            [sgn * 0.36 * S, brainCenterY - 0.08 * S, -0.10 * S],
            [sgn * 0.26 * S, brainCenterY - 0.02 * S, -0.28 * S]
        ];
        turretPivot.add(
            makeMesh(`brain_gyrus_upper_${tag}`, makeTaperedTube(gyriA, [0.042 * S, 0.056 * S, 0.052 * S, 0.054 * S, 0.038 * S], 14, 8), matBrain),
            makeMesh(`brain_gyrus_lower_${tag}`, makeTaperedTube(gyriB, [0.038 * S, 0.052 * S, 0.050 * S, 0.036 * S], 12, 8), matBrain)
        );
    }

    // Translucent Pressurized Glass Bio-Dome (Closed Watertight Lathe)
    const domeProfile = [
        [0, 0], [L.rDome, 0], [L.rDome, L.domeH * 0.42],
        [L.rDome * 0.94, L.domeH * 0.64], [L.rDome * 0.74, L.domeH * 0.84],
        [L.rDome * 0.42, L.domeH * 0.96], [0, L.domeH]
    ];
    const glassDome = markNamedPart(makeMesh('vat_glass_dome', makeLatheProfile(domeProfile, 24), matGlass, false));
    glassDome.position.y = L.vatCollarH + 0.01 * S;
    turretPivot.add(glassDome);

    // 3 External Structural Retaining Ribs Supporting Top Psychic Spire
    const spireBaseY = L.vatCollarH + L.domeH + 0.01 * S;
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const ribPts = [
            [c * (L.rDome + 0.04 * S), L.vatCollarH + 0.01 * S, s * (L.rDome + 0.04 * S)],
            [c * (L.rDome + 0.06 * S), L.vatCollarH + L.domeH * 0.52, s * (L.rDome + 0.06 * S)],
            [c * (L.rDome * 0.72), L.vatCollarH + L.domeH * 0.90, s * (L.rDome * 0.72)],
            [c * 0.14 * S, spireBaseY + 0.04 * S, s * 0.14 * S]
        ];
        turretPivot.add(makeMesh(`vat_retaining_rib_${i}`, makeTaperedTube(ribPts, [0.046 * S, 0.040 * S, 0.036 * S, 0.034 * S], 12, 8), matSteel));
    }

    // Articulated Twin Armored Blast Shutters (Controlled by domeOpen via Offset Groups)
    const openRad = domeOpen * 0.68;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shPivot = markNamedPart(mountPivotAtLocal(`shutter_${side}_pivot`, turretPivot, [sgn * (L.rVatCollar + 0.02 * S), L.vatCollarH + 0.02 * S, -0.04 * S], {
            role: 'armor_shutter', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-45, 5] : [-5, 45] }
        }));
        const shOff = makeOffsetGroup(shPivot, `shutter_${side}_offset`, { rot: [0, 0, -sgn * openRad] });
        const shPlate = makeMesh(`shutter_plate_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.44 * S, 0.64 * S, 0.024 * S, 2, 2.5)), matArmor);
        shPlate.position.set(sgn * 0.05 * S, 0.22 * S, 0);
        shPlate.rotation.z = sgn * 0.18;
        const shTrim = makeMesh(`shutter_trim_${side}`, makeRoundedBox(0.06 * S, 0.36 * S, 0.12 * S, 0.012 * S, 1, 2.5), matBrass);
        shTrim.position.set(sgn * 0.095 * S, 0.22 * S, 0);
        shTrim.rotation.z = sgn * 0.18;
        shOff.add(shPlate, shTrim);
    }

    // 7. Standard Energy Core Spire (core_pivot) atop Vat Apex
    const spireCap = makeMesh('psi_spire_cap', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 0.10 * S], [0.10 * S, 0.24 * S], [0, 0.28 * S]], 14), matBrass);
    spireCap.position.y = spireBaseY - 0.02 * S;
    turretPivot.add(spireCap);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretPivot, [0, spireBaseY + 0.30 * S, 0], {
        role: 'energy_core', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 1.1 }
    }));
    const psiOrb = markNamedPart(makeMesh('psi_crown_orb', makeSmoothBlob(0.14 * S, { wSeg: 14, hSeg: 12, amp: 0.02 }), matPsiCore, false));
    const psiRing = makeMesh('psi_focus_ring', new THREE.TorusGeometry(0.24 * S, 0.026 * S, 8, 20), matBrass);
    psiRing.rotation.x = Math.PI * 0.5;
    const psiStem = makeMesh('psi_crown_stem', makeRoundedBox(0.06 * S, 0.16 * S, 0.06 * S, 0.012 * S, 1, 2.5), matSteel);
    psiStem.position.y = -0.10 * S;
    corePivot.add(psiOrb, psiRing, psiStem);

    // 8. Forward Psychic Wave Projector (barrel_pitch_pivot -> recoil_pivot)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, L.vatCollarH + 0.10 * S, L.rVatCollar - 0.02 * S], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 10] }
    }));
    const emitterCradle = makeMesh('psi_emitter_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.18 * S, 0.26 * S, 0.022 * S, 2, 2.5)), matTrim);
    emitterCradle.position.set(0, 0, 0.08 * S);
    barrelPitchPivot.add(emitterCradle);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.20 * S], {
        role: 'weapon_recoil', kind: 'prismatic_slide', axes: ['z'], slideAxis: [0, 0, 1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const emitterHousing = makeMesh('psi_wave_projector', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.34 * S, 0.020 * S, 2, 2.5)), matSteel);
    emitterHousing.position.set(0, 0, 0.14 * S);
    const emitterDish = makeMesh('psi_wave_lens', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.16 * S, 0.10 * S], [0.10 * S, 0.12 * S], [0, 0.08 * S]], 14), matBrass);
    emitterDish.rotation.x = Math.PI * 0.5;
    emitterDish.position.set(0, 0, 0.28 * S);
    const emitterGlow = makeMesh('psi_wave_core', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matPsiCore, false);
    emitterGlow.position.set(0, 0, 0.36 * S);
    recoilPivot.add(emitterHousing, emitterDish, emitterGlow);

    // 9. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.groundClearance + 0.42 * S, hHalfL - 0.82 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.44 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('psychic_beacon', corePivot, [0, 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_tank_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_brain_vat', type: 'sphere', parentNode: turretPivot,
        center: [0, L.vatCollarH + L.domeH * 0.52, 0], radius: L.rDome + 0.08 * S, layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.trackFrontZ - L.trackRearZ).toFixed(4))
        }
    });
}