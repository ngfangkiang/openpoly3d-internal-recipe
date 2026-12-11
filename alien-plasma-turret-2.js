// Asset: alien_plasma_turret | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// Features: 360-deg yaw carapace, elevating multi-barrel plasma array, recoil slide, pulsing energy core

export const meta = {
    id: 'alien_plasma_turret',
    name: 'Alien Plasma Turret',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['alien', 'turret', 'defense', 'exoplanet', 'plasma', 'tower_defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xenotech_violet', options: ['xenotech_violet', 'bio_obsidian', 'solar_chitin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        barrelCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasShieldPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Xenotech Twin-Lance', values: { colorway: 'xenotech_violet', accentColor: '', towerHeight: 1.8, barrelCount: 2, hasShieldPylons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout Sentry', values: { colorway: 'bio_obsidian', accentColor: '', towerHeight: 1.4, barrelCount: 1, hasShieldPylons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tri-Barrel Spire Citadel', values: { colorway: 'solar_chitin', accentColor: '', towerHeight: 2.2, barrelCount: 3, hasShieldPylons: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Overcharged Night Watch', values: { colorway: 'xenotech_violet', accentColor: '#00E5FF', towerHeight: 2.0, barrelCount: 2, hasShieldPylons: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unshielded Tri-Cannon', values: { colorway: 'bio_obsidian', accentColor: '#FF3B6B', towerHeight: 1.6, barrelCount: 3, hasShieldPylons: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_crystal_pylon', 'alien_spore_bunker', 'exoplanet_plasma_conduit', 'alien_hover_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xenotech_violet', 'bio_obsidian', 'solar_chitin'], 'xenotech_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 1.4, 2.2, 1.8);
    const barrelCount = clampInt(options.barrelCount, 1, 3, 2);
    const hasShieldPylons = options.hasShieldPylons !== undefined ? Boolean(options.hasShieldPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, barrelCount, hasShieldPylons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        xenotech_violet: { carapace: '#513E7C', trim: '#2A253B', alloy: '#C6A36B', plinth: '#343846', glow: '#00E5FF', lens: '#7CEEFF' },
        bio_obsidian: { carapace: '#2D3848', trim: '#1B2029', alloy: '#9FB4C8', plinth: '#2A2E38', glow: '#39FF88', lens: '#96FFD0' },
        solar_chitin: { carapace: '#8D492E', trim: '#3D2621', alloy: '#DFB05A', plinth: '#423936', glow: '#FF9E2C', lens: '#FFE08A' }
    };
    const pal = PALETTES[colorway] || PALETTES.xenotech_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.34 * S;
    const shaftH = towerHeight * S;
    const pedestalTopY = plinthH + shaftH - 0.04 * S;
    const yawPivotY = pedestalTopY + 0.14 * S;

    const L = strictLayout({
        S,
        rPlinthOuter: 1.42 * S,
        rPlinthUpper: 1.14 * S,
        plinthH,
        shaftW: 1.08 * S,
        shaftD: 1.08 * S,
        shaftH,
        pedestalTopY,
        yawPivotY,
        rSlewRing: 0.56 * S,
        headLen: 1.56 * S,
        headHalfW: 0.58 * S,
        headH: 0.72 * S,
        trunnionLocalY: 0.42 * S,
        trunnionLocalZ: 0.34 * S,
        breechFrontZ: 0.32 * S,
        barrelLen: (barrelCount === 1 ? 1.38 : barrelCount === 2 ? 1.24 : 1.16) * S,
        rBarrelBase: (barrelCount === 1 ? 0.145 : barrelCount === 2 ? 0.105 : 0.088) * S,
        barrelSpread: (barrelCount === 2 ? 0.185 : 0.145) * S,
        recoilStroke: 0.22 * S,
        headTopLocalY: 0.86 * S
    });

    const matPlinth = makeMat('mat_turret_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matCarapace = makeMat('mat_turret_carapace', 'primary_surface', {
        color: pal.carapace, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.12, microKind: 'carbon_weave'
    });
    const matAlloy = makeMat('mat_turret_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSlewRing = makeMat('mat_turret_slew_ring', 'metal_hardware', {
        color: pal.alloy, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCoreRing = makeMat('mat_turret_core_ring', 'metal_hardware', {
        color: pal.alloy, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matLens = makeMat('mat_turret_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.25,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matPlasma = makeMat('mat_turret_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matPlasma, { pulseHz: 1.15, pulseAmpRange: [0.78, 1.24] });

    const matGlyphDecal = makeCanvasDecal('mat_turret_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: pal.alloy, accentColor: glowHex });
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('XENO-09', w * 0.5, h * 0.86, w * 0.72);
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xenotech_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_plinth) matByName.mat_turret_plinth.color.set(p.plinth);
        if (matByName.mat_turret_carapace) matByName.mat_turret_carapace.color.set(p.carapace);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_alloy) matByName.mat_turret_alloy.color.set(p.alloy);
        if (matByName.mat_turret_slew_ring) matByName.mat_turret_slew_ring.color.set(p.alloy);
        if (matByName.mat_turret_core_ring) matByName.mat_turret_core_ring.color.set(p.alloy);
        if (matByName.mat_turret_lens) {
            matByName.mat_turret_lens.color.set(p.lens);
            setDayEmissive(matByName.mat_turret_lens, g, 0.20);
            setNightEmissive(matByName.mat_turret_lens, g, 0.85);
        }
        if (matByName.mat_turret_plasma) {
            matByName.mat_turret_plasma.color.set(g);
            setDayEmissive(matByName.mat_turret_plasma, g, 0.38);
            setNightEmissive(matByName.mat_turret_plasma, g, 1.65);
        }
        if (matByName.mat_turret_glyph_decal) {
            setDayEmissive(matByName.mat_turret_glyph_decal, g, 0.18);
            setNightEmissive(matByName.mat_turret_glyph_decal, g, 1.15);
        }
    });

    // 1. Grounded Stepped Exoplanet Plinth & Stabilizer Buttresses
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthOuter, 0],
        [L.rPlinthOuter * 0.96, L.plinthH * 0.52],
        [L.rPlinthUpper, L.plinthH * 0.60],
        [L.rPlinthUpper * 0.94, L.plinthH],
        [0, L.plinthH]
    ], 12);
    const plinthMesh = markNamedPart(makeMesh('turret_exoplanet_plinth', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);

    const plinthRingGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinthUpper * 0.86, 0],
        [L.rPlinthUpper * 0.82, 0.08 * S],
        [0, 0.08 * S]
    ], 12);
    const plinthRing = makeMesh('turret_plinth_collar', plinthRingGeo, matTrim);
    plinthRing.position.set(0, L.plinthH - 0.015 * S, 0);
    animGroup.add(plinthRing);

    const rockGeo = makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15, seed: 17 }));
    const rockAngles = [0.42, 2.08, 3.85, 5.42];
    for (const [ri, ang] of rockAngles.entries()) {
        const rDist = L.rPlinthOuter * 0.72;
        const rock = makeMesh(`exoplanet_rock_${ri + 1}`, rockGeo, matPlinth);
        rock.position.set(Math.cos(ang) * rDist, 0.16 * S, Math.sin(ang) * rDist);
        rock.rotation.set((rand() - 0.5) * 0.18, ang + 0.5, (rand() - 0.5) * 0.18);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // Tapered Armored Pedestal Tower
    const shaftMesh = markNamedPart(makeMesh(
        'turret_pedestal_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.35, 0.84)),
        matCarapace
    ));
    shaftMesh.position.set(0, L.plinthH + L.shaftH * 0.5 - 0.04 * S, 0);
    animGroup.add(shaftMesh);

    const midBandGeo = makeLatheProfile([
        [0, 0],
        [L.shaftW * 0.62, 0],
        [L.shaftW * 0.65, 0.06 * S],
        [L.shaftW * 0.60, 0.14 * S],
        [0, 0.14 * S]
    ], 12);
    const midBand = makeMesh('turret_shaft_band', midBandGeo, matTrim);
    midBand.position.set(0, L.plinthH + L.shaftH * 0.48, 0);
    animGroup.add(midBand);

    // 4 Diagonal Anchor Buttress Legs
    const buttressPts = [
        [0, 0],
        [0.44 * S, 0],
        [0.36 * S, 0.24 * S],
        [0.14 * S, L.shaftH * 0.58],
        [0, L.shaftH * 0.62]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.18 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    const footPadGeo = makeRoundedBox(0.28 * S, 0.10 * S, 0.34 * S, 0.025 * S, 1, 2.5);
    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.05 * S], [0.035 * S, 0.07 * S], [0, 0.07 * S]], 8);
    for (const [bi, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
        const bGroup = new THREE.Group();
        bGroup.rotation.y = ang;
        const leg = makeMesh(`turret_buttress_${bi + 1}`, buttressGeo, matTrim);
        leg.position.set(0, L.plinthH * 0.86, L.shaftW * 0.42);
        const pad = makeMesh(`turret_buttress_pad_${bi + 1}`, footPadGeo, matAlloy);
        pad.position.set(0, L.plinthH * 0.90, L.shaftW * 0.42 + 0.34 * S);
        const bolt = makeMesh(`turret_buttress_bolt_${bi + 1}`, anchorBoltGeo, matCarapace);
        bolt.position.set(0, L.plinthH * 0.94, L.shaftW * 0.42 + 0.38 * S);
        bGroup.add(leg, pad, bolt);
        animGroup.add(bGroup);
    }
    buttressGeo.dispose(); footPadGeo.dispose(); anchorBoltGeo.dispose();

    // Front Recessed Power Hatch + Xenotech Glyph Decal (mounted proud of tapered shaft)
    const hatchMesh = markNamedPart(makeMesh(
        'turret_front_hatch',
        makeRecessedPanel(0.56 * S, 0.62 * S, 0.14 * S, 0.07 * S, 0.06 * S, 0.016 * S),
        matTrim
    ));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.015 * S, [0, -L.shaftH * 0.06, 0], animGroup);
    mountSurfaceDecal('turret_hatch_glyph', hatchMesh, matGlyphDecal, [0.38 * S, 0.42 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Pedestal Vent Louvers (back_34 detail)
    const louverGeo = makeRoundedBox(0.52 * S, 0.055 * S, 0.10 * S, 0.012 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const ly = L.plinthH + L.shaftH * (0.28 + li * 0.12);
        const taperFactor = 1 - 0.16 * ((ly - L.plinthH) / L.shaftH);
        const louver = makeMesh(`turret_rear_louver_${li + 1}`, louverGeo, matAlloy);
        louver.position.set(0, ly, -(L.shaftD * 0.5 * taperFactor + 0.02 * S));
        louver.rotation.x = 0.24;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // Hero Asymmetric Base Ancillaries (STRICTLY BELOW yawPivotY - 0.12*S for 360-deg sweep safety)
    const capCanisterGeo = makeLatheProfile([
        [0, 0],
        [0.16 * S, 0],
        [0.19 * S, 0.08 * S],
        [0.19 * S, 0.46 * S],
        [0.14 * S, 0.56 * S],
        [0, 0.56 * S]
    ], 12);
    const capCanister = markNamedPart(makeMesh('turret_side_capacitor', capCanisterGeo, matTrim));
    capCanister.position.set(-L.shaftW * 0.66, L.plinthH - 0.02 * S, -0.14 * S);
    const capGlowRing = makeMesh('turret_capacitor_ring', new THREE.TorusGeometry(0.188 * S, 0.022 * S, 8, 16), matPlasma, false);
    capGlowRing.rotation.x = Math.PI * 0.5;
    capGlowRing.position.set(-L.shaftW * 0.66, L.plinthH + 0.28 * S, -0.14 * S);
    const conduitGeo = makeTaperedTube([
        [-L.shaftW * 0.66, L.plinthH + 0.50 * S, -0.14 * S],
        [-L.shaftW * 0.62, L.plinthH + 0.72 * S, -0.12 * S],
        [-L.shaftW * 0.42, L.plinthH + 0.76 * S, -0.06 * S]
    ], [0.048 * S, 0.045 * S, 0.042 * S], 10, 8);
    const conduit = makeMesh('turret_power_conduit', conduitGeo, matAlloy);
    animGroup.add(capCanister, capGlowRing, conduit);

    // Opposite Plinth Corner Exoplanet Crystal Cluster (clamped inside plinth footprint)
    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.075 * S, 0.04 * S], [0.085 * S, 0.26 * S], [0, 0.42 * S]
    ], 6));
    for (const [ci, dx, dz, ry, tilt, sc] of [
        [1, 0.88 * S, 0.56 * S, 0.3, 0.14, 1.0],
        [2, 0.98 * S, 0.44 * S, 1.4, -0.22, 0.72]
    ]) {
        const cr = makeMesh(`exoplanet_crystal_${ci}`, crystalGeo, matPlasma, false);
        cr.position.set(dx, L.plinthH * 0.62, dz);
        cr.rotation.set(tilt, ry, -tilt * 0.6);
        cr.scale.setScalar(sc);
        animGroup.add(cr);
    }
    crystalGeo.dispose();

    // Stationary Bearing Collar on Pedestal Top
    const bearingCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rSlewRing * 1.12, 0],
        [L.rSlewRing * 1.06, 0.14 * S],
        [0, 0.14 * S]
    ], 16);
    const bearingCollar = markNamedPart(makeMesh('turret_bearing_collar', bearingCollarGeo, matAlloy));
    bearingCollar.position.set(0, L.pedestalTopY - 0.02 * S, 0);
    animGroup.add(bearingCollar);

    // 2. Rotating Turret Head (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rSlewRing, -0.02 * S],
        [L.rSlewRing * 0.94, 0.12 * S],
        [0, 0.12 * S]
    ], 16);
    turretYawPivot.add(markNamedPart(makeMesh('turret_slew_ring', slewRingGeo, matSlewRing)));

    // Sculpted Alien Carapace Turret Dome via makeLoftSurface along +Z
    const headLoftGeo = makeLoftSurface(
        [
            [0, 0.36 * S, -L.headLen * 0.54],
            [0, 0.42 * S, -L.headLen * 0.22],
            [0, 0.40 * S, L.headLen * 0.16],
            [0, 0.34 * S, L.headLen * 0.46]
        ],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.42 * S, scaleY: 0.34 * S },
            { t: 0.35, profile: 'd_trim', scaleX: L.headHalfW, scaleY: L.headH * 0.62 },
            { t: 0.72, profile: 'd_trim', scaleX: L.headHalfW * 0.92, scaleY: L.headH * 0.56 },
            { t: 1.0, profile: 'd_trim', scaleX: 0.36 * S, scaleY: 0.28 * S }
        ],
        { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const headCarapace = markNamedPart(makeMesh('turret_head_carapace', headLoftGeo, matCarapace));
    turretYawPivot.add(headCarapace);

    const headBelly = makeMesh('turret_head_chassis', makeRoundedBox(L.headHalfW * 1.56, 0.28 * S, L.headLen * 0.78, 0.06 * S, 2, 2.4), matTrim);
    headBelly.position.set(0, 0.20 * S, -0.04 * S);
    turretYawPivot.add(headBelly);

    // Dorsal Spine Crest (top_down silhouette)
    const crestPts = [
        [-L.headLen * 0.44, 0],
        [-L.headLen * 0.18, 0.24 * S],
        [L.headLen * 0.18, 0.20 * S],
        [L.headLen * 0.36, 0.06 * S],
        [L.headLen * 0.36, 0]
    ];
    const dorsalCrest = makeMesh(
        'turret_dorsal_crest',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.025 * S })),
        matAlloy
    );
    dorsalCrest.position.set(0, L.headTopLocalY - 0.14 * S, 0);
    turretYawPivot.add(dorsalCrest);

    // Twin Trunnion Cheeks
    const cheekPts = [
        [-0.24 * S, 0],
        [0.24 * S, 0],
        [0.18 * S, 0.42 * S],
        [-0.14 * S, 0.46 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.11 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sgn * (L.barrelSpread + 0.19 * S), 0.14 * S, L.trunnionLocalZ);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    // Rear Spinning Energy Core (core_pivot, back_34 focal feature)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, 0.40 * S, -L.headLen * 0.50], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreOrb = makeMesh('turret_plasma_core_orb', new THREE.OctahedronGeometry(0.16 * S, 1), matPlasma, false);
    const coreRing = makeMesh('turret_plasma_core_ring', new THREE.TorusGeometry(0.22 * S, 0.028 * S, 8, 16), matCoreRing);
    corePivot.add(coreOrb, coreRing);

    // Protective Rear Core Cage Ribs
    const ribGeo = makeTaperedTube([
        [0, 0.18 * S, -L.headLen * 0.42],
        [0, 0.40 * S, -L.headLen * 0.64],
        [0, 0.62 * S, -L.headLen * 0.40]
    ], 0.032 * S, 8, 6);
    for (const [ri, rx] of [-0.18 * S, 0.18 * S].entries()) {
        const rib = makeMesh(`turret_core_rib_${ri + 1}`, ribGeo, matAlloy);
        rib.position.x = rx;
        turretYawPivot.add(rib);
    }
    ribGeo.dispose();

    // Hero Asymmetric Left-Side Targeting Optic Pod + Antennae (mounted on turretYawPivot)
    const opticHousing = markNamedPart(makeMesh('turret_optic_pod', makeRoundedBox(0.24 * S, 0.26 * S, 0.42 * S, 0.05 * S, 2, 2.4), matTrim));
    opticHousing.position.set(L.headHalfW + 0.06 * S, 0.56 * S, 0.06 * S);
    const opticLens = makeMesh('turret_optic_lens', new THREE.SphereGeometry(0.10 * S, 12, 10), matLens, false);
    opticLens.position.set(L.headHalfW + 0.06 * S, 0.56 * S, 0.24 * S);
    const opticRim = makeMesh('turret_optic_rim', new THREE.TorusGeometry(0.102 * S, 0.018 * S, 8, 16), matAlloy);
    opticRim.position.set(L.headHalfW + 0.06 * S, 0.56 * S, 0.24 * S);
    const ant1 = makeMesh('turret_sensor_antenna_1', makeTaperedTube([
        [L.headHalfW + 0.08 * S, 0.66 * S, -0.06 * S],
        [L.headHalfW + 0.14 * S, 1.06 * S, -0.22 * S]
    ], [0.024 * S, 0.010 * S], 6, 6), matAlloy);
    const ant2 = makeMesh('turret_sensor_antenna_2', makeTaperedTube([
        [L.headHalfW + 0.04 * S, 0.66 * S, -0.14 * S],
        [L.headHalfW + 0.08 * S, 0.94 * S, -0.28 * S]
    ], [0.018 * S, 0.008 * S], 6, 6), matAlloy);
    const antTip = makeMesh('turret_antenna_beacon', new THREE.SphereGeometry(0.032 * S, 8, 6), matPlasma, false);
    antTip.position.set(L.headHalfW + 0.14 * S, 1.07 * S, -0.22 * S);
    turretYawPivot.add(opticHousing, opticLens, opticRim, ant1, ant2, antTip);

    // Optional Swept Alien Energy Shield Pylons (hasShieldPylons structure knob)
    if (hasShieldPylons) {
        const pylonPts = [
            [-0.42 * S, -0.18 * S],
            [0.34 * S, -0.22 * S],
            [0.52 * S, 0.06 * S],
            [0.26 * S, 0.38 * S],
            [-0.36 * S, 0.28 * S]
        ];
        const pylonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pylonPts, 0.09 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.03 * S }));
        const stripGeo = makeRoundedBox(0.04 * S, 0.05 * S, 0.56 * S, 0.01 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const px = sgn * (L.headHalfW + 0.26 * S);
            const pylon = markNamedPart(makeMesh(`turret_shield_pylon_${sgn > 0 ? 'l' : 'r'}`, pylonGeo, matCarapace));
            pylon.position.set(px, 0.42 * S, -0.02 * S);
            pylon.rotation.z = -sgn * 0.22;
            const strip = makeMesh(`turret_pylon_glow_${sgn > 0 ? 'l' : 'r'}`, stripGeo, matPlasma, false);
            strip.position.set(px + sgn * 0.045 * S, 0.42 * S, 0.02 * S);
            strip.rotation.z = -sgn * 0.22;
            turretYawPivot.add(pylon, strip);
            makeStrutBetween(
                `turret_pylon_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.headHalfW * 0.82), 0.36 * S, -0.04 * S],
                [px, 0.40 * S, -0.04 * S],
                0.045 * S, matAlloy, { parent: turretYawPivot, embed: 0.04 * S }
            );
        }
        pylonGeo.dispose(); stripGeo.dispose();
    }

    // 3. Elevating Breech & Multi-Barrel Recoil Assembly (barrel_pitch_pivot -> recoil_pivot)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const breechW = Math.max(0.38 * S, L.barrelSpread * 2 + L.rBarrelBase * 2.1);
    const breechMesh = markNamedPart(makeMesh(
        'turret_breech_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(breechW, 0.36 * S, 0.64 * S, 0.05 * S, 2, 2.4)),
        matTrim
    ));
    breechMesh.position.set(0, 0, 0.02 * S);
    barrelPitchPivot.add(breechMesh);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.breechFrontZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Compute barrel XY offsets (aligned lobes for 1, 2, or 3 barrels)
    const barrelOffsets = [];
    if (barrelCount === 1) {
        barrelOffsets.push([0, 0]);
    } else if (barrelCount === 2) {
        barrelOffsets.push([-L.barrelSpread, 0], [L.barrelSpread, 0]);
    } else {
        for (let b = 0; b < 3; b++) {
            const ang = Math.PI * 0.5 + (b * 2 * Math.PI) / 3;
            barrelOffsets.push([Math.cos(ang) * L.barrelSpread, Math.sin(ang) * L.barrelSpread]);
        }
    }

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrelBase * 1.12, 0],
        [L.rBarrelBase, 0.14 * S],
        [L.rBarrelBase * 0.88, L.barrelLen * 0.68],
        [L.rBarrelBase * 0.72, L.barrelLen * 0.90],
        [L.rBarrelBase * 0.92, L.barrelLen * 0.96],
        [L.rBarrelBase * 0.64, L.barrelLen],
        [0, L.barrelLen]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);

    const coilGeo = new THREE.TorusGeometry(L.rBarrelBase * 1.02, 0.020 * S, 8, 14);
    const muzzleTipGeo = new THREE.TorusGeometry(L.rBarrelBase * 0.72, 0.024 * S, 8, 14);

    for (const [bi, [bx, by]] of barrelOffsets.entries()) {
        const bMesh = markNamedPart(makeMesh(`turret_plasma_barrel_${bi + 1}`, barrelGeo, matAlloy));
        bMesh.position.set(bx, by, -0.04 * S);
        recoilPivot.add(bMesh);

        for (let ci = 0; ci < 2; ci++) {
            const coil = makeMesh(`turret_barrel_${bi + 1}_coil_${ci + 1}`, coilGeo, matPlasma, false);
            coil.position.set(bx, by, L.barrelLen * (0.34 + ci * 0.30));
            recoilPivot.add(coil);
        }
        const muzzleRing = makeMesh(`turret_barrel_${bi + 1}_muzzle`, muzzleTipGeo, matPlasma, false);
        muzzleRing.position.set(bx, by, L.barrelLen - 0.02 * S);
        recoilPivot.add(muzzleRing);
    }
    barrelGeo.dispose(); coilGeo.dispose(); muzzleTipGeo.dispose();

    // Barrel Stabilizer Clamp Collar (aligned to barrel layout)
    if (barrelCount === 1) {
        const finGeo = makeRoundedBox(0.05 * S, 0.24 * S, L.barrelLen * 0.62, 0.012 * S, 1, 2.5);
        const topFin = makeMesh('turret_lance_fin_top', finGeo, matCarapace);
        topFin.position.set(0, L.rBarrelBase + 0.06 * S, L.barrelLen * 0.38);
        const botFin = makeMesh('turret_lance_fin_bot', finGeo, matCarapace);
        botFin.position.set(0, -(L.rBarrelBase + 0.06 * S), L.barrelLen * 0.38);
        recoilPivot.add(topFin, botFin);
        finGeo.dispose();
    } else if (barrelCount === 2) {
        const clampGeo = makeRoundedBox(L.barrelSpread * 2 + L.rBarrelBase * 2.2, L.rBarrelBase * 1.9, 0.14 * S, 0.03 * S, 2, 2.4);
        const clampMid = makeMesh('turret_barrel_clamp', clampGeo, matCarapace);
        clampMid.position.set(0, 0, L.barrelLen * 0.50);
        recoilPivot.add(clampMid);
        clampGeo.dispose();
    } else {
        const triPts = [];
        for (let k = 0; k < 12; k++) {
            const ang = Math.PI * 0.5 + (k / 12) * Math.PI * 2;
            const lobe = Math.cos(3 * (ang - Math.PI * 0.5));
            const r = L.barrelSpread + L.rBarrelBase * (0.85 + 0.42 * lobe);
            triPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        const triClamp = makeMesh('turret_barrel_clamp', makeBeveledExtrude(triPts, 0.14 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S }), matCarapace);
        triClamp.position.set(0, 0, L.barrelLen * 0.50);
        recoilPivot.add(triClamp);
    }

    // 4. Strongly-Bound Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.shaftW * 0.66 - 0.18 * S, L.plinthH + 0.28 * S, -0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('roof_mount', turretYawPivot, [0, L.headTopLocalY + 0.04 * S, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, shaftMesh], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrel', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}