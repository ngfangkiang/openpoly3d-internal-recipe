// Asset: prism_laser_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'prism_laser_tower',
    name: 'Prism Laser Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotating_emitter', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower', 'prism', 'laser', 'turret', 'defense', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_prism', options: ['cobalt_prism', 'solar_citadel', 'obsidian_pulse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        prismTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasRelayAncillaries: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Prism Tower', values: { colorway: 'cobalt_prism', accentColor: '', towerHeight: 4.8, prismTiers: 2, hasRelayAncillaries: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Emitter', values: { colorway: 'cobalt_prism', accentColor: '', towerHeight: 3.8, prismTiers: 1, hasRelayAncillaries: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Solar Citadel', values: { colorway: 'solar_citadel', accentColor: '', towerHeight: 5.8, prismTiers: 3, hasRelayAncillaries: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Night Spire', values: { colorway: 'obsidian_pulse', accentColor: '#00E5FF', towerHeight: 4.8, prismTiers: 3, hasRelayAncillaries: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Solar Obelisk', values: { colorway: 'solar_citadel', accentColor: '#FF3B6B', towerHeight: 5.3, prismTiers: 1, hasRelayAncillaries: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tesla_coil_tower', 'missile_battery_turret', 'plasma_shield_pylon', 'radar_sensor_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeBeveledExtrude, makeTaperedTube, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, attachCenteredSpinMesh,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_prism', 'solar_citadel', 'obsidian_pulse'], 'cobalt_prism');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 5.8, 4.8);
    const prismTiers = clampInt(options.prismTiers, 1, 3, 2);
    const hasRelayAncillaries = options.hasRelayAncillaries !== undefined ? Boolean(options.hasRelayAncillaries) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, prismTiers, hasRelayAncillaries, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cobalt_prism: {
            armor: '#DCE3EC', trim: '#2F5EA8', plinth: '#5B6472',
            darkMetal: '#3A414A', brass: '#D4A24C', glass: '#8FD3F4', glow: '#00E5FF'
        },
        solar_citadel: {
            armor: '#EAE0CF', trim: '#B84734', plinth: '#6E665E',
            darkMetal: '#423C38', brass: '#DCAA48', glass: '#FFE09E', glow: '#FF9E2C'
        },
        obsidian_pulse: {
            armor: '#464E5C', trim: '#63478A', plinth: '#343A44',
            darkMetal: '#272C34', brass: '#B8C4D0', glass: '#C79EFF', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_prism;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftWBase = 1.46 * S;
    const plinthHBase = 0.34 * S;
    const plinthUpperHBase = 0.16 * S;
    const plinthTopYBase = plinthHBase + plinthUpperHBase - 0.02 * S;
    const shaftHBase = towerHeight * 0.56 * S;
    const shaftBotYBase = plinthTopYBase - 0.04 * S;
    const shaftTopYBase = shaftBotYBase + shaftHBase;
    const slewYBase = shaftTopYBase + 0.06 * S;

    const L = strictLayout({
        S,
        towerHeight: towerHeight * S,
        prismTiers,
        hasRelayAncillaries,
        plinthH: plinthHBase,
        plinthUpperH: plinthUpperHBase,
        plinthTopY: plinthTopYBase,
        rPlinth: shaftWBase * 1.14,
        rPlinthUpper: shaftWBase * 0.90,
        shaftW: shaftWBase,
        shaftH: shaftHBase,
        shaftBotY: shaftBotYBase,
        shaftTopY: shaftTopYBase,
        shaftTaper: 0.84,
        slewY: slewYBase,
        rDeck: 0.64 * S,
        deckH: 0.16 * S,
        ringLocalY: 0.19 * S,
        rRing: 0.82 * S,
        trunnionLocalY: 0.66 * S,
        yokeHalfX: 0.46 * S,
        cradleW: 0.68 * S,
        cradleH: 0.52 * S,
        cradleD: 0.82 * S,
        rPrism: 0.23 * S,
        prismH: 0.64 * S,
        barrelBaseZ: 0.40 * S,
        barrelLen: 1.06 * S,
        rBarrel: 0.12 * S
    });

    const matPlinth = makeMat('mat_tower_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_tower_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tower_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.14
    });
    const matDarkMetal = makeMat('mat_tower_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRingMetal = makeMat('mat_tower_ring_metal', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRingDark = makeMat('mat_tower_ring_dark', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false, aoAxis: 'radial_y'
    });
    const matPrismCore = makeMat('mat_tower_prism_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.16, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matPrismCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_prism;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_plinth) matByName.mat_tower_plinth.color.set(p.plinth);
        if (matByName.mat_tower_armor) matByName.mat_tower_armor.color.set(p.armor);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_dark_metal) matByName.mat_tower_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_ring_metal) matByName.mat_tower_ring_metal.color.set(p.brass);
        if (matByName.mat_tower_ring_dark) matByName.mat_tower_ring_dark.color.set(p.darkMetal);
        if (matByName.mat_tower_glass) matByName.mat_tower_glass.color.set(p.glass);
        if (matByName.mat_tower_prism_core) {
            matByName.mat_tower_prism_core.color.set(g);
            setDayEmissive(matByName.mat_tower_prism_core, g, 0.35);
            setNightEmissive(matByName.mat_tower_prism_core, g, 1.55);
        }
    });

    const emblemDecalMat = makeCanvasDecal('mat_tower_emblem_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: '#232934', primaryColor: pal.trim, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.68);
        ctx2d.lineTo(w * 0.22, h * 0.68);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PRISM-01', w * 0.5, h * 0.86, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });

    const plinthBaseGeo = makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth * 0.94, L.plinthH], [0, L.plinthH]
    ], 8);
    const plinthBase = markNamedPart(makeMesh('tower_plinth_base', plinthBaseGeo, matPlinth));
    plinthBase.rotation.y = Math.PI / 8;
    animGroup.add(plinthBase);

    const plinthUpperGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rPlinthUpper, L.plinthH - 0.02 * S],
        [L.rPlinthUpper * 0.96, L.plinthTopY], [0, L.plinthTopY]
    ], 8);
    const plinthUpper = makeMesh('tower_plinth_collar', plinthUpperGeo, matDarkMetal);
    plinthUpper.rotation.y = Math.PI / 8;
    animGroup.add(plinthUpper);

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.10 * S, 2, 2.4, L.shaftTaper));
    const shaftMesh = markNamedPart(makeMesh('tower_armor_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const buttressPts = [
        [-0.22 * S, 0], [0.28 * S, 0], [0.24 * S, 0.38 * S],
        [0.06 * S, 1.05 * S], [-0.22 * S, 1.15 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.28 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    const boltCapGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.058 * S, 0.045 * S], [0, 0.055 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const dist = L.shaftW * 0.62;
        const bx = Math.sin(ang) * dist;
        const bz = Math.cos(ang) * dist;
        const buttress = makeMesh(`tower_buttress_${i + 1}`, buttressGeo, matTrim);
        buttress.position.set(bx, L.plinthTopY - 0.03 * S, bz);
        buttress.rotation.y = ang;
        animGroup.add(buttress);

        const bolt = makeMesh(`tower_anchor_bolt_${i + 1}`, boltCapGeo, matBrass);
        bolt.position.set(Math.sin(ang) * (L.rPlinth * 0.80), L.plinthH - 0.01 * S, Math.cos(ang) * (L.rPlinth * 0.80));
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    boltCapGeo.dispose();

    const bandFracs = [0.28, 0.66, 0.94];
    for (const [bi, frac] of bandFracs.entries()) {
        const bandW = L.shaftW * (1 - (1 - L.shaftTaper) * frac) + 0.09 * S;
        const bandH = bi === 2 ? 0.18 * S : 0.12 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW, bandH, bandW, 0.035 * S, 2, 2.5));
        const band = makeMesh(`tower_shaft_band_${bi + 1}`, bandGeo, bi === 2 ? matDarkMetal : matTrim);
        band.position.set(0, L.shaftBotY + L.shaftH * frac, 0);
        animGroup.add(band);
    }

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.shaftH * 0.86, 0.14 * S, 0.025 * S, 1, 2.5));
    const ribTilt = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const rMid = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * 0.5) * 1.32;
        const rib = makeMesh(`tower_corner_rib_${i + 1}`, ribGeo, matDarkMetal);
        rib.position.set(Math.sin(ang) * rMid, L.shaftBotY + L.shaftH * 0.50, Math.cos(ang) * rMid);
        rib.rotation.y = ang;
        rib.rotateX(-ribTilt);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const hatchFrac = 0.36;
    const hatchY = L.shaftBotY + L.shaftH * hatchFrac;
    const zWallFront = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * hatchFrac);
    const hatchD = 0.22 * S;
    const hatchRecess = 0.09 * S;
    const hatchMesh = markNamedPart(makeMesh(
        'tower_service_hatch',
        makeRecessedPanel(0.68 * S, 0.78 * S, hatchD, 0.08 * S, hatchRecess, 0.02 * S),
        matDarkMetal
    ));
    hatchMesh.position.set(0, hatchY, zWallFront + 0.055 * S);
    animGroup.add(hatchMesh);
    mountSurfaceDecal('tower_hatch_emblem', hatchMesh, emblemDecalMat, [0.44 * S, 0.44 * S], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const rearRadMesh = markNamedPart(makeMesh(
        'tower_rear_radiator',
        makeRecessedPanel(0.76 * S, 0.92 * S, 0.22 * S, 0.08 * S, 0.10 * S, 0.02 * S, { face: '-z' }),
        matDarkMetal
    ));
    rearRadMesh.position.set(0, L.shaftBotY + L.shaftH * 0.48, -(L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * 0.48) + 0.055 * S));
    animGroup.add(rearRadMesh);

    const finGeo = makeRoundedBox(0.56 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`tower_rear_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(0, rearRadMesh.position.y - 0.24 * S + f * 0.16 * S, rearRadMesh.position.z - 0.05 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
        const zRearBot = -(L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * 0.16) + 0.04 * S);
        const zRearTop = -(L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * 0.80) + 0.04 * S);
        makeStrutBetween(
            `tower_rear_pipe_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.44 * S, L.shaftBotY + L.shaftH * 0.16, zRearBot],
            [sgn * 0.40 * S, L.shaftBotY + L.shaftH * 0.80, zRearTop],
            0.036 * S, matBrass, { parent: animGroup, embed: 0.03 * S }
        );
    }

    if (L.hasRelayAncillaries) {
        const capX = L.shaftW * 0.64;
        const capZ = -L.shaftW * 0.30;
        const capH = 0.86 * S;
        const capBox = markNamedPart(makeMesh(
            'tower_capacitor_bank',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, capH, 0.48 * S, 0.04 * S, 2, 2.45)),
            matTrim
        ));
        capBox.position.set(capX, L.plinthTopY + capH * 0.5 - 0.03 * S, capZ);
        animGroup.add(capBox);

        const capTop = makeMesh('tower_capacitor_cap', makeRoundedBox(0.36 * S, 0.10 * S, 0.42 * S, 0.025 * S, 1, 2.5), matDarkMetal);
        capTop.position.set(capX, L.plinthTopY + capH + 0.01 * S, capZ);
        animGroup.add(capTop);

        const beaconGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0], [0.08 * S, 0.08 * S], [0.055 * S, 0.13 * S], [0, 0.145 * S]
        ], 10);
        const beacon = makeMesh('tower_relay_beacon', beaconGeo, matPrismCore, false);
        beacon.position.set(capX, L.plinthTopY + capH + 0.05 * S, capZ);
        animGroup.add(beacon);

        const conduitPts = [
            [capX - 0.14 * S, L.plinthTopY + capH * 0.72, capZ],
            [capX - 0.06 * S, L.plinthTopY + capH * 0.92, capZ + 0.10 * S],
            [L.shaftW * 0.44, L.shaftBotY + L.shaftH * 0.44, capZ + 0.16 * S]
        ];
        const conduit = makeMesh('tower_power_conduit', makeTaperedTube(conduitPts, 0.048 * S, 12, 8), matDarkMetal);
        animGroup.add(conduit);
    }

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rDeck * 0.94, -0.06 * S], [L.rDeck, 0.02 * S],
        [L.rDeck, L.deckH], [L.rDeck * 0.88, L.deckH + 0.05 * S], [0, L.deckH + 0.05 * S]
    ], 16);
    const slewDeck = markNamedPart(makeMesh('turret_slew_deck', slewGeo, matDarkMetal));
    turretYaw.add(slewDeck);

    const neckGeo = makeLatheProfile([
        [0, L.deckH], [0.34 * S, L.deckH], [0.28 * S, L.trunnionLocalY - 0.10 * S], [0, L.trunnionLocalY - 0.10 * S]
    ], 12);
    const turretNeck = makeMesh('turret_central_pedestal', neckGeo, matArmor);
    turretYaw.add(turretNeck);

    const yokePts = [
        [-0.24 * S, 0], [0.24 * S, 0], [0.18 * S, L.trunnionLocalY + 0.10 * S],
        [-0.18 * S, L.trunnionLocalY + 0.10 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.14 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.04 * S }));
    const trunCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.07 * S], [0, 0.08 * S]], 10);
    for (const sgn of [-1, 1]) {
        const yoke = markNamedPart(makeMesh(`turret_yoke_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matArmor));
        yoke.position.set(sgn * L.yokeHalfX, L.deckH - 0.04 * S, 0);
        turretYaw.add(yoke);

        const cap = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunCapGeo, matBrass);
        cap.position.set(sgn * (L.yokeHalfX + 0.06 * S), L.trunnionLocalY, 0);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        turretYaw.add(cap);
    }
    yokeGeo.dispose();
    trunCapGeo.dispose();

    const bustleMesh = markNamedPart(makeMesh(
        'turret_rear_bustle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.36 * S, 0.42 * S, 0.05 * S, 2, 2.45)),
        matTrim
    ));
    bustleMesh.position.set(0, L.deckH + 0.22 * S, -0.46 * S);
    turretYaw.add(bustleMesh);

    const bustleFinGeo = makeRoundedBox(0.06 * S, 0.26 * S, 0.30 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const bFin = makeMesh(`turret_bustle_fin_${sgn > 0 ? 'l' : 'r'}`, bustleFinGeo, matDarkMetal);
        bFin.position.set(sgn * 0.22 * S, L.deckH + 0.24 * S, -0.62 * S);
        turretYaw.add(bFin);
    }
    bustleFinGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYaw, [0, L.ringLocalY, 0], {
        role: 'prism_resonator_ring', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));

    const ringMirrorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.08 * S, 0.02 * S, 1, 2.5));
    for (let t = 0; t < L.prismTiers; t++) {
        const tierY = (t - (L.prismTiers - 1) * 0.5) * 0.13 * S;
        const rTier = L.rRing - t * 0.05 * S;
        const ringPts = [];
        const segs = 20;
        for (let k = 0; k < segs; k++) {
            const a = (k / segs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rTier, tierY, Math.sin(a) * rTier]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.032 * S, segs, 6, { closed: true, profile: 'rect' });
        const ringMesh = makeMesh(`prism_focus_ring_${t + 1}`, ringGeo, t % 2 === 0 ? matRingMetal : matRingDark);
        attachCenteredSpinMesh(ringOuterPivot, ringMesh, 'y', { autoRecenter: false });

        for (let m = 0; m < 4; m++) {
            const ma = (m / 4) * Math.PI * 2 + t * (Math.PI * 0.25);
            const fin = makeMesh(`prism_ring_node_${t + 1}_${m + 1}`, ringMirrorGeo, matRingMetal);
            fin.position.set(Math.cos(ma) * (rTier + 0.04 * S), tierY, Math.sin(ma) * (rTier + 0.04 * S));
            fin.rotation.y = -ma + Math.PI * 0.5;
            ringOuterPivot.add(fin);
        }
    }
    ringMirrorGeo.dispose();

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));

    const cradleMesh = markNamedPart(makeMesh(
        'turret_prism_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.06 * S, 2, 2.4)),
        matArmor
    ));
    cradleMesh.position.set(0, -0.02 * S, -0.02 * S);
    barrelPitch.add(cradleMesh);

    const cradleCollar = makeMesh('turret_cradle_band', makeRoundedBox(L.cradleW + 0.06 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.5), matTrim);
    cradleCollar.position.set(0, -0.02 * S, -0.10 * S);
    barrelPitch.add(cradleCollar);

    const topSight = makeMesh(
        'turret_top_rangefinder',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.36 * S, 0.03 * S, 2, 2.5)),
        matDarkMetal
    );
    topSight.position.set(0, L.cradleH * 0.5 + 0.05 * S, -0.14 * S);
    barrelPitch.add(topSight);

    const sightLens = makeMesh('turret_sight_lens', makeRoundedBox(0.16 * S, 0.08 * S, 0.04 * S, 0.015 * S, 1, 2.5), matPrismCore, false);
    sightLens.position.set(0, L.cradleH * 0.5 + 0.05 * S, 0.05 * S);
    barrelPitch.add(sightLens);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitch, [0, L.cradleH * 0.5 + 0.32 * S, 0.10 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));

    const prismCoreLathe = makeLatheProfile([
        [0, -L.prismH * 0.5], [L.rPrism * 0.72, -L.prismH * 0.22],
        [L.rPrism, 0], [L.rPrism * 0.68, L.prismH * 0.24], [0, L.prismH * 0.5]
    ], 6);
    const prismCoreGeo = bakeConvexEdgeHighlight(makeFaceted(prismCoreLathe, true));
    const prismCoreMesh = markNamedPart(makeMesh('prism_crystal_core', prismCoreGeo, matPrismCore, false));
    attachCenteredSpinMesh(corePivot, prismCoreMesh, 'y', { autoRecenter: false });

    const prismShroudLathe = makeLatheProfile([
        [0, -L.prismH * 0.58], [L.rPrism * 0.88, -L.prismH * 0.24],
        [L.rPrism * 1.18, 0], [L.rPrism * 0.84, L.prismH * 0.26], [0, L.prismH * 0.58]
    ], 6);
    const prismShroudGeo = makeFaceted(prismShroudLathe, true);
    const prismShroud = makeMesh('prism_glass_shroud', prismShroudGeo, matGlass, false);
    attachCenteredSpinMesh(corePivot, prismShroud, 'y', { autoRecenter: false });

    const prismPedestal = makeMesh(
        'prism_core_mount',
        makeLatheProfile([[0, 0], [0.22 * S, 0], [0.16 * S, 0.14 * S], [0, 0.14 * S]], 8),
        matBrass
    );
    prismPedestal.position.set(0, L.cradleH * 0.5 - 0.04 * S, 0.10 * S);
    barrelPitch.add(prismPedestal);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0.02 * S, L.barrelBaseZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.18 * S, 0] }
    }));

    const emitterBarrelGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rBarrel * 1.45, -0.06 * S], [L.rBarrel * 1.30, 0.18 * S],
        [L.rBarrel, 0.22 * S], [L.rBarrel * 0.86, L.barrelLen * 0.82],
        [L.rBarrel * 1.12, L.barrelLen * 0.90], [L.rBarrel * 1.04, L.barrelLen], [0, L.barrelLen]
    ], 12);
    const emitterBarrel = markNamedPart(makeMesh('emitter_core_barrel', emitterBarrelGeo, matDarkMetal));
    emitterBarrel.rotation.x = Math.PI * 0.5;
    recoilPivot.add(emitterBarrel);

    const apertureGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.85, 0], [L.rBarrel * 1.85, 0.06 * S],
        [L.rBarrel * 1.42, 0.09 * S], [0, 0.09 * S]
    ], 12);
    for (let a = 0; a < L.prismTiers; a++) {
        const az = 0.20 * S + a * ((L.barrelLen - 0.36 * S) / Math.max(1, L.prismTiers));
        const ap = makeMesh(`emitter_focus_collar_${a + 1}`, apertureGeo, matBrass);
        ap.position.set(0, 0, az);
        ap.rotation.x = Math.PI * 0.5;
        recoilPivot.add(ap);
    }
    apertureGeo.dispose();

    const prongR = L.rBarrel * 1.65;
    for (let b = 0; b < 3; b++) {
        const ba = Math.PI * 0.5 + (b * Math.PI * 2) / 3;
        const px = Math.cos(ba) * prongR;
        const py = Math.sin(ba) * prongR;
        makeStrutBetween(
            `emitter_focus_prong_${b + 1}`,
            [px * 1.05, py * 1.05, 0.02 * S],
            [px * 0.88, py * 0.88, L.barrelLen + 0.04 * S],
            [0.034 * S, 0.024 * S], matBrass, { parent: recoilPivot, embed: 0.02 * S }
        );
    }

    const muzzleLensGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.86, 0], [L.rBarrel * 0.78, 0.06 * S], [0, 0.11 * S]
    ], 12);
    const muzzleLens = markNamedPart(makeMesh('emitter_muzzle_lens', muzzleLensGeo, matPrismCore, false));
    muzzleLens.position.set(0, 0, L.barrelLen - 0.02 * S);
    muzzleLens.rotation.x = Math.PI * 0.5;
    recoilPivot.add(muzzleLens);

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.09 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', barrelPitch, [0, L.cradleH * 0.5 + 0.14 * S, -0.14 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthBase, shaftMesh], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turretYaw], { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}