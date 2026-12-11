// Asset: skateboard_deck | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase

export const meta = {
    id: 'skateboard_deck',
    name: 'Street Pro Skateboard Deck',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['web3d_showcase', 'commercial_product', 'customizable_colorway'],
    sceneTags: ['skateboard', 'deck', 'street', 'sports', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'street_flame',
            options: ['street_flame', 'cyber_neon', 'maple_classic']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        deckWidth: {
            type: 'number',
            group: 'proportion',
            default: 0.26,
            min: 0.22,
            max: 0.32,
            step: 0.02
        },
        hasTruckMounts: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Street Flame Pro Deck',
            values: { colorway: 'street_flame', accentColor: '', deckWidth: 0.26, hasTruckMounts: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cruiser Blank Deck',
            values: { colorway: 'maple_classic', accentColor: '', deckWidth: 0.22, hasTruckMounts: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Wide Vert Collector Edition',
            values: { colorway: 'cyber_neon', accentColor: '', deckWidth: 0.32, hasTruckMounts: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Neon Night Drop Showcase',
            values: { colorway: 'cyber_neon', accentColor: '#00E5FF', deckWidth: 0.28, hasTruckMounts: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Raw Maple Heritage Deck',
            values: { colorway: 'maple_classic', accentColor: '#FF9E2C', deckWidth: 0.30, hasTruckMounts: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'street_skate_helmet',
        'pro_skate_wheel_set',
        'urban_grind_rail',
        'retro_boombox_prop'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['street_flame', 'cyber_neon', 'maple_classic'], 'street_flame');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckWidth = clamp(options.deckWidth, 0.22, 0.32, 0.26);
    const hasTruckMounts = options.hasTruckMounts !== undefined ? Boolean(options.hasTruckMounts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, deckWidth, hasTruckMounts, nightMode, scale: S });

    const PALETTES = {
        street_flame: {
            graphic: '#C93B4B',
            maple: '#C89662',
            grip: '#23272E',
            metal: '#B8C4D0',
            plinth: '#252A34',
            bushing: '#FF9E2C',
            rail: '#FFF6E5',
            glow: '#FF9E2C'
        },
        cyber_neon: {
            graphic: '#2F6FD6',
            maple: '#B58352',
            grip: '#1E2229',
            metal: '#8FD3F4',
            plinth: '#1F242D',
            bushing: '#FF3B6B',
            rail: '#00E5FF',
            glow: '#00E5FF'
        },
        maple_classic: {
            graphic: '#3B8C5A',
            maple: '#D4A24C',
            grip: '#2A2E35',
            metal: '#D4A24C',
            plinth: '#2B2420',
            bushing: '#C93B4B',
            rail: '#E2C285',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.street_flame;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.64 * S,
        plinthH: 0.14 * S,
        plinthD: 0.50 * S,
        footH: 0.024 * S,
        padH: 0.028 * S,
        deckW: deckWidth * S,
        deckFlatH: 0.62 * S,
        deckThick: 0.036 * S,
        kickH: 0.17 * S,
        deckCenterY: 0.65 * S,
        truckOffsetY: 0.23 * S,
        rOrbit: 0.39 * S,
        rBolt: 0.008 * S,
        rAxle: 0.011 * S,
        rBushing: 0.018 * S,
        hasTruckMounts
    });

    const matDeckGraphic = makeMat('mat_deck_graphic', 'primary_surface', {
        color: pal.graphic,
        roughness: 0.18,
        metalness: 0.08,
        hdrClearcoat: 0.78
    });
    const matMaple = makeMat('mat_deck_maple', 'wood_natural', {
        color: pal.maple,
        roughness: 0.68,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matGrip = makeMat('mat_deck_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.90,
        metalness: 0.03,
        microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_deck_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_deck_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matBushing = makeMat('mat_deck_bushing', 'cloth_accent', {
        color: pal.bushing,
        roughness: 0.44,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matRail = makeMat('mat_deck_rail', 'organic_skin', {
        color: pal.rail,
        roughness: 0.36,
        metalness: 0.06
    });
    const matGlow = makeMat('mat_deck_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.street_flame;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_deck_graphic) matByName.mat_deck_graphic.color.set(p.graphic);
        if (matByName.mat_deck_maple) matByName.mat_deck_maple.color.set(p.maple);
        if (matByName.mat_deck_grip) matByName.mat_deck_grip.color.set(p.grip);
        if (matByName.mat_deck_metal) matByName.mat_deck_metal.color.set(p.metal);
        if (matByName.mat_deck_plinth) matByName.mat_deck_plinth.color.set(p.plinth);
        if (matByName.mat_deck_bushing) matByName.mat_deck_bushing.color.set(p.bushing);
        if (matByName.mat_deck_rail) matByName.mat_deck_rail.color.set(p.rail);
        if (matByName.mat_deck_glow) {
            matByName.mat_deck_glow.color.set(g);
            setDayEmissive(matByName.mat_deck_glow, g, 0.35);
            setNightEmissive(matByName.mat_deck_glow, g, 1.50);
        }
    });

    // 1. Showcase Plinth, Feet & Front Spec Plaque
    const plinthY = L.footH + L.plinthH * 0.5 - 0.008 * S;
    const plinthTopY = plinthY + L.plinthH * 0.5;
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.034 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, plinthY, 0);
    animGroup.add(plinth);

    const topPad = markNamedPart(makeMesh(
        'plinth_top_pad',
        makeRoundedBox(L.plinthW * 0.82, L.padH, L.plinthD * 0.76, 0.014 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    const padTopY = plinthTopY + L.padH - 0.008 * S;
    topPad.position.set(0, plinthTopY + L.padH * 0.5 - 0.008 * S, 0);
    animGroup.add(topPad);

    const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
            foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
        const ledStrip = makeMesh(
            `plinth_led_strip_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.018 * S, 0.022 * S, L.plinthD * 0.68, 0.006 * S, 1, 2.4),
            matGlow,
            false
        );
        ledStrip.position.set(sx * (L.plinthW * 0.5 + 0.003 * S), plinthY, 0);
        animGroup.add(ledStrip);
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.30 * S, 0.088 * S, 0.040 * S, 0.012 * S, 2, 2.55),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_deck_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('7-PLY MAPLE PRO', w * 0.5, h * 0.48, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('CONCAVE DOUBLE-KICK', w * 0.5, h * 0.78, w - 56);
    }, {
        width: 512,
        height: 160,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.30,
        nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.25 * S, 0.062 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, padTopY + 0.055 * S, L.plinthD * 0.28], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    corePivot.add(makeMesh(
        'showcase_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0))),
        matGlow,
        false
    ));

    // 2. Display Stand Spine, Rear Vent & Lower Cradle Jaws
    const spineH = 0.64 * S;
    const spineZ = -0.072 * S;
    const standSpine = markNamedPart(makeMesh(
        'stand_rear_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, spineH, 0.068 * S, 0.018 * S, 2, 2.5)),
        matPlinth
    ));
    standSpine.position.set(0, padTopY + spineH * 0.5 - 0.012 * S, spineZ);
    animGroup.add(standSpine);

    const rearVent = makeMesh(
        'stand_rear_vent',
        makeRecessedPanel(0.078 * S, 0.36 * S, 0.036 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
        matMetal
    );
    rearVent.position.set(0, padTopY + spineH * 0.52, spineZ - 0.022 * S);
    animGroup.add(rearVent);

    const collarGeo = makeRoundedBox(0.14 * S, 0.042 * S, 0.088 * S, 0.012 * S, 2, 2.5);
    const upperCollar = makeMesh('stand_collar_upper', collarGeo, matMetal);
    upperCollar.position.set(0, L.deckCenterY + 0.11 * S, -0.038 * S);
    const lowerCollar = makeMesh('stand_collar_lower', collarGeo, matMetal);
    lowerCollar.position.set(0, L.deckCenterY - 0.15 * S, -0.038 * S);
    animGroup.add(upperCollar, lowerCollar);
    collarGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.13 * S, 0.12 * S, 0.012 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const arm = makeMesh(`stand_cradle_arm_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matMetal);
        arm.position.set(sx * (L.deckW * 0.32), padTopY + 0.055 * S, -0.010 * S);
        animGroup.add(arm);
    }
    cradleGeo.dispose();

    // 3. Sculpted 7-Ply Maple Skateboard Deck (Core, Graphic Laminate, Nose & Tail Kicks, Grip Tape)
    const deckCore = markNamedPart(makeMesh(
        'deck_core_plank',
        makeRoundedBox(L.deckW, L.deckFlatH, L.deckThick, 0.032 * S, 3, 2.55),
        matMaple
    ));
    deckCore.position.set(0, L.deckCenterY, 0);
    animGroup.add(deckCore);

    const deckGraphicVeneer = markNamedPart(makeMesh(
        'deck_graphic_veneer',
        makeRoundedBox(L.deckW * 0.94, L.deckFlatH * 0.96, 0.014 * S, 0.024 * S, 3, 2.55),
        matDeckGraphic
    ));
    deckGraphicVeneer.position.set(0, L.deckCenterY, L.deckThick * 0.5 + 0.002 * S);
    animGroup.add(deckGraphicVeneer);

    const hw = L.deckW * 0.48;
    const nosePts = [
        [-hw, 0],
        [hw, 0],
        [hw * 0.92, L.kickH * 0.42],
        [hw * 0.64, L.kickH * 0.78],
        [hw * 0.28, L.kickH * 0.96],
        [0, L.kickH],
        [-hw * 0.28, L.kickH * 0.96],
        [-hw * 0.64, L.kickH * 0.78],
        [-hw * 0.92, L.kickH * 0.42]
    ];
    const noseKickGeo = makeBeveledExtrude(nosePts, L.deckThick * 0.90, 0.006 * S, {
        axis: 'z',
        cornerRadius: 0.012 * S,
        bevelSegments: 2,
        smoothBevel: true
    });
    const noseKick = markNamedPart(makeMesh('deck_nose_kick', noseKickGeo, matDeckGraphic));
    noseKick.position.set(0, L.deckCenterY + L.deckFlatH * 0.5 - 0.020 * S, -0.002 * S);
    noseKick.rotation.x = -0.24;
    animGroup.add(noseKick);
    noseKickGeo.dispose();

    const tailPts = nosePts.map(([px, py]) => [px, -py]);
    const tailKickGeo = makeBeveledExtrude(tailPts, L.deckThick * 0.90, 0.006 * S, {
        axis: 'z',
        cornerRadius: 0.012 * S,
        bevelSegments: 2,
        smoothBevel: true
    });
    const tailKick = markNamedPart(makeMesh('deck_tail_kick', tailKickGeo, matDeckGraphic));
    tailKick.position.set(0, L.deckCenterY - L.deckFlatH * 0.5 + 0.020 * S, -0.002 * S);
    tailKick.rotation.x = 0.24;
    animGroup.add(tailKick);
    tailKickGeo.dispose();

    const gripRecess = markNamedPart(makeMesh(
        'deck_grip_recess',
        makeRecessedPanel(L.deckW * 0.88, L.deckFlatH * 0.90, 0.016 * S, 0.016 * S, 0.007 * S, 0.004 * S, { upAxis: '-z' }),
        matGrip
    ));
    gripRecess.position.set(0, L.deckCenterY, -L.deckThick * 0.5 - 0.002 * S);
    animGroup.add(gripRecess);

    // 4. Center Street-Art Deck Graphic Decal (+Z Unobstructed Center Zone)
    const matDeckDecal = makeCanvasDecal('mat_deck_center_art', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141821';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);

        ctx2d.fillStyle = pal.graphic;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.28, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.68, h * 0.52);
        ctx2d.lineTo(w * 0.54, h * 0.52);
        ctx2d.lineTo(w * 0.60, h * 0.72);
        ctx2d.lineTo(w * 0.34, h * 0.42);
        ctx2d.lineTo(w * 0.48, h * 0.42);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OPENPOLY SKATE', w * 0.5, h * 0.86, w - 72);
    }, {
        width: 512,
        height: 512,
        transparent: false,
        roughness: 0.20,
        metalness: 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('deck_art_decal', deckGraphicVeneer, matDeckDecal, [L.deckW * 0.72, 0.25 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 5. Edge Slide Rails & Mounting Bolts
    const railGeo = makeRoundedBox(0.018 * S, L.deckFlatH * 0.52, 0.014 * S, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`deck_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matRail);
        rail.position.set(sx * (L.deckW * 0.41), L.deckCenterY, L.deckThick * 0.5 + 0.009 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    for (const [bi, bx, by] of [
        [1, -1, L.truckOffsetY],
        [2, 1, L.truckOffsetY],
        [3, -1, -L.truckOffsetY],
        [4, 1, -L.truckOffsetY]
    ]) {
        const bolt = makeMesh(`deck_bolt_${bi}`, boltGeo, matMetal);
        bolt.position.set(bx * (L.deckW * 0.22), L.deckCenterY + by, -L.deckThick * 0.5 - 0.007 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 6. Structure Knob: Truck Mounting Hardware & Orbit Showcase Ring
    if (L.hasTruckMounts) {
        const riserGeo = makeRoundedBox(L.deckW * 0.46, 0.068 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const baseplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.42, 0.058 * S, 0.022 * S, 0.006 * S, 2, 2.5));
        const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.76, 0.032 * S, 0.038 * S, 0.010 * S, 2, 2.5));
        const axleGeo = makeLatheProfile([
            [0, -L.deckW * 0.48],
            [L.rAxle, -L.deckW * 0.48],
            [L.rAxle, L.deckW * 0.48],
            [0, L.deckW * 0.48]
        ], 10);
        const bushingGeo = makeLatheProfile([
            [0, 0],
            [L.rBushing, 0],
            [L.rBushing * 0.86, 0.026 * S],
            [0, 0.026 * S]
        ], 12);

        for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
            const ty = L.deckCenterY + sy * L.truckOffsetY;
            const zBase = L.deckThick * 0.5 + 0.006 * S;

            const riser = makeMesh(`truck_riser_${tag}`, riserGeo, matBushing);
            riser.position.set(0, ty, zBase + 0.004 * S);

            const baseplate = markNamedPart(makeMesh(`truck_baseplate_${tag}`, baseplateGeo, matMetal));
            baseplate.position.set(0, ty, zBase + 0.018 * S);

            const bushing = makeMesh(`truck_bushing_${tag}`, bushingGeo, matBushing);
            bushing.rotation.x = Math.PI * 0.5;
            bushing.position.set(0, ty, zBase + 0.026 * S);

            const hanger = markNamedPart(makeMesh(`truck_hanger_${tag}`, hangerGeo, matMetal));
            hanger.position.set(0, ty, zBase + 0.052 * S);

            const axle = makeMesh(`truck_axle_${tag}`, axleGeo, matMetal);
            axle.rotation.z = -Math.PI * 0.5;
            axle.position.set(0, ty, zBase + 0.052 * S);

            animGroup.add(riser, baseplate, bushing, hanger, axle);
        }
        riserGeo.dispose();
        baseplateGeo.dispose();
        hangerGeo.dispose();
        axleGeo.dispose();
        bushingGeo.dispose();

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.deckCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 8, 28);
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(Math.PI * 0.5, 0, 0);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            const node = makeMesh(`orbit_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            node.position.set(sx * L.rOrbit, 0, 0);
            ringPivot.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.deckCenterY + L.deckFlatH * 0.5 + L.kickH + 0.10 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_skateboard_deck_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}