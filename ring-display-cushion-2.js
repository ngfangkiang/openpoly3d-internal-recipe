// Asset: ring_display_cushion | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped boutique walnut-and-brass plinth + tilted plush two-lobe velvet cushion + optional 18K solitaire ring & silk corner tassels.
// Rig: handheld_showcase (core_pivot gemstone, ring_1_pivot showcase halo, label_anchor & ring_mount sockets).

export const meta = {
    id: 'ring_display_cushion',
    name: 'Ring Display Cushion',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'jewelry_display'],
    sceneTags: ['ecommerce', 'jewelry', 'ring', 'cushion', 'velvet', 'luxury', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'midnight_sapphire', 'emerald_velvet', 'ivory_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cushionPlumpness: { type: 'number', group: 'proportion', default: 0.36, min: 0.26, max: 0.48, step: 0.02 },
        hasShowcaseRing: { type: 'boolean', group: 'structure', default: true },
        hasCornerTassels: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Crimson Showcase',
            values: { colorway: 'royal_crimson', accentColor: '', cushionPlumpness: 0.36, hasShowcaseRing: true, hasCornerTassels: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Ivory Cushion',
            values: { colorway: 'ivory_pearl', accentColor: '', cushionPlumpness: 0.26, hasShowcaseRing: false, hasCornerTassels: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Emerald Solitaire',
            values: { colorway: 'emerald_velvet', accentColor: '', cushionPlumpness: 0.48, hasShowcaseRing: true, hasCornerTassels: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Boutique Glow',
            values: { colorway: 'midnight_sapphire', accentColor: '#00E5FF', cushionPlumpness: 0.38, hasShowcaseRing: true, hasCornerTassels: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Pearl Solitaire',
            values: { colorway: 'ivory_pearl', accentColor: '#FF9E2C', cushionPlumpness: 0.32, hasShowcaseRing: true, hasCornerTassels: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['necklace_display_bust', 'velvet_ring_box', 'watch_display_stand', 'earring_display_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'midnight_sapphire', 'emerald_velvet', 'ivory_pearl'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cushionPlumpness = clamp(options.cushionPlumpness, 0.26, 0.48, 0.36);
    const hasShowcaseRing = options.hasShowcaseRing !== undefined ? Boolean(options.hasShowcaseRing) : true;
    const hasCornerTassels = options.hasCornerTassels !== undefined ? Boolean(options.hasCornerTassels) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cushionPlumpness, hasShowcaseRing, hasCornerTassels, nightMode, scale: S });

    const PALETTES = {
        royal_crimson: {
            velvet: '#8E1D34', velvetDeep: '#5A1021', satin: '#F3E3C9',
            plinth: '#3E271A', metal: '#D8A94E', gem: '#E8F7FF', glow: '#FF9E2C'
        },
        midnight_sapphire: {
            velvet: '#1E3468', velvetDeep: '#101D3D', satin: '#DCE6F5',
            plinth: '#232833', metal: '#C8D2DE', gem: '#9FE8FF', glow: '#00E5FF'
        },
        emerald_velvet: {
            velvet: '#1B5E42', velvetDeep: '#0E3826', satin: '#F5E9CE',
            plinth: '#352419', metal: '#DFB156', gem: '#D9FFF0', glow: '#56E39F'
        },
        ivory_pearl: {
            velvet: '#EDE4D5', velvetDeep: '#C9BCA8', satin: '#D6B88C',
            plinth: '#4C3626', metal: '#D4A24C', gem: '#FFF4E2', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        footH: 0.055 * S,
        rFoot: 0.052 * S,
        plinthW: 1.04 * S,
        plinthH: 0.16 * S,
        plinthD: 0.96 * S,
        trayW: 0.92 * S,
        trayH: 0.068 * S,
        trayD: 0.84 * S,
        cushW: 0.78 * S,
        cushH: cushionPlumpness * S,
        cushD: 0.72 * S,
        tiltRad: 0.18,
        rRing: 0.165 * S,
        rBand: 0.024 * S,
        rGem: 0.095 * S,
        rOrbit: 0.34 * S
    });

    const matVelvet = makeMat('mat_cushion_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matVelvetDeep = makeMat('mat_cushion_velvet_deep', 'secondary_trim', {
        color: pal.velvetDeep, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSatin = makeMat('mat_cushion_satin', 'primary_surface', {
        color: pal.satin, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matPlinth = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.plinth, roughness: 0.68, metalness: 0.04, microKind: 'wood'
    });
    const matMetal = makeMat('mat_boutique_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGem = makeMat('mat_solitaire_gem', 'glass_clear', {
        color: pal.gem, roughness: 0.08, metalness: 0.14, hdrClearcoat: 0.95,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matLed = makeMat('mat_plinth_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cushion_velvet) matByName.mat_cushion_velvet.color.set(p.velvet);
        if (matByName.mat_cushion_velvet_deep) matByName.mat_cushion_velvet_deep.color.set(p.velvetDeep);
        if (matByName.mat_cushion_satin) matByName.mat_cushion_satin.color.set(p.satin);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinth);
        if (matByName.mat_boutique_brass) matByName.mat_boutique_brass.color.set(p.metal);
        if (matByName.mat_solitaire_gem) {
            matByName.mat_solitaire_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_solitaire_gem, p.gem, 0.22);
            setNightEmissive(matByName.mat_solitaire_gem, g, 1.15);
        }
        if (matByName.mat_plinth_led) {
            matByName.mat_plinth_led.color.set(g);
            setDayEmissive(matByName.mat_plinth_led, g, 0.24);
            setNightEmissive(matByName.mat_plinth_led, g, 1.45);
        }
    });

    // ---- 1. Stepped Boutique Plinth & Hardware ----
    const plinthBaseY = L.footH * 0.72 + L.plinthH * 0.5;
    const plinthBase = markNamedPart(makeMesh(
        'plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthBase.position.set(0, plinthBaseY, 0);
    animGroup.add(plinthBase);

    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot * 0.68, 0],
        [L.rFoot * 0.96, L.footH * 0.34],
        [L.rFoot * 0.88, L.footH * 0.72],
        [L.rFoot * 0.62, L.footH * 1.12],
        [0, L.footH * 1.12]
    ], lodSeg(14, 10));
    const bracketGeo = makeRoundedBox(0.095 * S, L.plinthH * 0.72, 0.095 * S, 0.016 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0, sz * (L.plinthD * 0.38));
            animGroup.add(foot);

            const bracket = makeMesh(`plinth_corner_bracket_${tag}`, bracketGeo, matMetal);
            bracket.position.set(
                sx * (L.plinthW * 0.5 - 0.036 * S),
                plinthBaseY,
                sz * (L.plinthD * 0.5 - 0.036 * S)
            );
            animGroup.add(bracket);
        }
    }
    footGeo.dispose();
    bracketGeo.dispose();

    const plinthTopY = plinthBaseY + L.plinthH * 0.5;
    const brassCollarH = 0.026 * S;
    const brassCollar = markNamedPart(makeMesh(
        'plinth_brass_collar',
        makeRoundedBox(L.plinthW * 0.94, brassCollarH, L.plinthD * 0.94, 0.018 * S, 2, 2.5),
        matMetal
    ));
    brassCollar.position.set(0, plinthTopY + brassCollarH * 0.35, 0);
    animGroup.add(brassCollar);

    const trayY = plinthTopY + brassCollarH * 0.72 + L.trayH * 0.5;
    const plinthTray = markNamedPart(makeMesh(
        'plinth_upper_tray',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.055 * S, 0.036 * S, 0.012 * S, { upAxis: '+y' }),
        matPlinth
    ));
    plinthTray.position.set(0, trayY, 0);
    animGroup.add(plinthTray);

    const ledStripGeo = makeRoundedBox(L.plinthW * 0.56, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    const ledFront = makeMesh('plinth_led_strip_f', ledStripGeo, matLed, false);
    ledFront.position.set(0, plinthTopY + brassCollarH * 0.36, L.plinthD * 0.472);
    const ledBack = makeMesh('plinth_led_strip_b', ledStripGeo, matLed, false);
    ledBack.position.set(0, plinthTopY + brassCollarH * 0.36, -L.plinthD * 0.472);
    animGroup.add(ledFront, ledBack);
    ledStripGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'plinth_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.096 * S, 0.036 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_boutique_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181412';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D8A94E';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#D8A94E';
        ctx2d.beginPath();
        ctx2d.moveTo(64, h * 0.5);
        ctx2d.lineTo(84, h * 0.28);
        ctx2d.lineTo(104, h * 0.5);
        ctx2d.lineTo(84, h * 0.72);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ATELIER · 18K', 128, h * 0.44, w - 160);
        ctx2d.fillStyle = '#D8A94E';
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('FINE JEWELRY SHOWCASE', 128, h * 0.72, w - 160);
    }, {
        width: 512, height: 160,
        dayEmissive: '#D8A94E', dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('plinth_plaque_face', plaqueHousing, matPlaqueDecal, [0.31 * S, 0.070 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlate = markNamedPart(makeMesh(
        'plinth_rear_plate',
        makeRecessedPanel(0.32 * S, 0.088 * S, 0.032 * S, 0.022 * S, 0.016 * S, 0.006 * S),
        matMetal
    ));
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, plinthBaseY, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearPlate);

    const screwGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const screw = makeMesh(`plinth_rear_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matSatin);
        screw.position.set(sx * 0.132 * S, plinthBaseY, -L.plinthD * 0.5 - 0.018 * S);
        animGroup.add(screw);
    }
    screwGeo.dispose();

    // ---- 2. Brass Cushion Cradle & Tilted Plush Velvet Cushion ----
    const trayFloorY = trayY + L.trayH * 0.5 - 0.032 * S;
    const cradleRear = makeMesh(
        'cushion_cradle_rear',
        makeRoundedBox(L.cushW * 0.72, 0.095 * S, 0.16 * S, 0.022 * S, 2, 2.4),
        matMetal
    );
    cradleRear.position.set(0, trayFloorY + 0.035 * S, -L.cushD * 0.24);
    const cradleFront = makeMesh(
        'cushion_cradle_front',
        makeRoundedBox(L.cushW * 0.72, 0.048 * S, 0.14 * S, 0.016 * S, 2, 2.4),
        matMetal
    );
    cradleFront.position.set(0, trayFloorY + 0.014 * S, L.cushD * 0.24);
    animGroup.add(cradleRear, cradleFront);

    const cushionGroup = markNamedPart(makeGroup('cushion_assembly'));
    cushionGroup.position.set(0, trayFloorY + 0.055 * S, 0);
    cushionGroup.rotation.x = L.tiltRad;
    animGroup.add(cushionGroup);

    const bolsterH = L.cushH * 0.58;
    const cushionBolster = markNamedPart(makeMesh(
        'cushion_lower_bolster',
        makeRoundedBox(L.cushW, bolsterH, L.cushD, bolsterH * 0.44, 4, 2.25, { taper: 0.94, taperAnchor: 'bottom' }),
        matVelvetDeep
    ));
    cushionBolster.position.set(0, bolsterH * 0.48, 0);
    cushionGroup.add(cushionBolster);

    const lobeH = L.cushH * 0.64;
    const lobeD = L.cushD * 0.485;
    const lobeGeo = makeRoundedBox(L.cushW * 0.97, lobeH, lobeD, lobeH * 0.44, 4, 2.25, { taper: 0.92, taperAnchor: 'bottom' });
    const lobeFront = markNamedPart(makeMesh('cushion_lobe_front', lobeGeo, matVelvet));
    lobeFront.position.set(0, bolsterH * 0.54 + lobeH * 0.36, lobeD * 0.51);
    const lobeBack = markNamedPart(makeMesh('cushion_lobe_back', lobeGeo, matVelvet));
    lobeBack.position.set(0, bolsterH * 0.54 + lobeH * 0.36, -lobeD * 0.51);
    cushionGroup.add(lobeFront, lobeBack);
    lobeGeo.dispose();

    const slotTopY = bolsterH * 0.54 + lobeH * 0.66;
    const slotLiner = makeMesh(
        'cushion_ring_slot_liner',
        makeRoundedBox(L.cushW * 0.62, lobeH * 0.46, 0.052 * S, 0.014 * S, 2, 2.3),
        matVelvetDeep
    );
    slotLiner.position.set(0, bolsterH * 0.58 + lobeH * 0.24, 0);
    cushionGroup.add(slotLiner);

    // Braided perimeter seam piping
    const pipePts = [];
    const pipeSegs = 28;
    const pHalfX = L.cushW * 0.49;
    const pHalfZ = L.cushD * 0.49;
    const pipeY = bolsterH * 0.56;
    for (let i = 0; i < pipeSegs; i++) {
        const a = (i / pipeSegs) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * pHalfX;
        const pz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72) * pHalfZ;
        pipePts.push([px, pipeY, pz]);
    }
    const seamPiping = markNamedPart(makeMesh(
        'cushion_seam_piping',
        makeTaperedTube(pipePts, 0.016 * S, lodSeg(32, 20), lodSeg(8, 6), { closed: true }),
        matMetal
    ));
    cushionGroup.add(seamPiping);

    // Satin ribbon straps hugging left and right sides of cushion
    const ribbonTopY = bolsterH * 0.54 + lobeH * 0.86;
    for (const sx of [-1, 1]) {
        const rx = sx * (L.cushW * 0.28);
        const ribPts = [
            [rx, bolsterH * 0.14, -L.cushD * 0.46],
            [rx, bolsterH * 0.62, -L.cushD * 0.48],
            [rx, ribbonTopY, -L.cushD * 0.24],
            [rx, slotTopY + 0.012 * S, 0],
            [rx, ribbonTopY, L.cushD * 0.24],
            [rx, bolsterH * 0.62, L.cushD * 0.48],
            [rx, bolsterH * 0.14, L.cushD * 0.46]
        ];
        const ribMesh = makeMesh(
            `cushion_satin_ribbon_${sx > 0 ? 'l' : 'r'}`,
            makeTaperedTube(ribPts, 0.016 * S, lodSeg(20, 14), lodSeg(8, 6), { profile: 'strap', aspect: 2.4, widthHint: [1, 0, 0] }),
            matSatin
        );
        cushionGroup.add(ribMesh);
    }

    // 4 Corner pearl/brass tuft buttons on cushion top
    const tuftPinGeo = new THREE.SphereGeometry(0.022 * S, lodSeg(10, 8), lodSeg(8, 6));
    const tuftBezelGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, lodSeg(14, 10));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const tx = sx * (L.cushW * 0.34);
            const tz = sz * (L.cushD * 0.30);
            const ty = bolsterH * 0.54 + lobeH * 0.82;
            const pin = makeMesh(`cushion_tuft_pearl_${tag}`, tuftPinGeo, matSatin);
            pin.position.set(tx, ty, tz);
            const bezel = makeMesh(`cushion_tuft_bezel_${tag}`, tuftBezelGeo, matMetal);
            bezel.rotation.x = Math.PI * 0.5;
            bezel.position.set(tx, ty - 0.004 * S, tz);
            cushionGroup.add(pin, bezel);
        }
    }
    tuftPinGeo.dispose();
    tuftBezelGeo.dispose();

    // Rear woven satin brand tag for back-3/4 silhouette detail
    const backTag = makeMesh(
        'cushion_rear_brand_tag',
        makeRoundedBox(0.095 * S, 0.042 * S, 0.012 * S, 0.004 * S, 2, 2.4),
        matSatin
    );
    backTag.position.set(-L.cushW * 0.24, pipeY - 0.012 * S, -L.cushD * 0.49);
    backTag.rotation.x = -0.22;
    cushionGroup.add(backTag);

    // ---- 3. Optional Structure: Corner Silk Tassels ----
    if (hasCornerTassels) {
        const capGeo = makeLatheProfile([
            [0, 0],
            [0.028 * S, 0],
            [0.024 * S, 0.024 * S],
            [0.016 * S, 0.044 * S],
            [0, 0.048 * S]
        ], lodSeg(12, 8));
        const skirtGeo = makeLatheProfile([
            [0, 0],
            [0.044 * S, 0],
            [0.036 * S, 0.056 * S],
            [0.024 * S, 0.098 * S],
            [0, 0.102 * S]
        ], lodSeg(12, 8));

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const cx = sx * (L.cushW * 0.46);
                const cz = sz * (L.cushD * 0.46);
                const ox = sx * (L.cushW * 0.54);
                const oz = sz * (L.cushD * 0.53);
                const cordPts = [
                    [cx, pipeY, cz],
                    [cx + sx * 0.045 * S, pipeY + 0.008 * S, cz + sz * 0.042 * S],
                    [ox, pipeY - 0.045 * S, oz]
                ];
                const cord = makeMesh(
                    `tassel_cord_${tag}`,
                    makeTaperedTube(cordPts, 0.012 * S, lodSeg(10, 6), lodSeg(8, 6)),
                    matMetal
                );
                const cap = makeMesh(`tassel_cap_${tag}`, capGeo, matMetal);
                cap.position.set(ox, pipeY - 0.088 * S, oz);
                const skirt = makeMesh(`tassel_skirt_${tag}`, skirtGeo, matSatin);
                skirt.position.set(ox, pipeY - 0.182 * S, oz);
                cushionGroup.add(cord, cap, skirt);
            }
        }
        capGeo.dispose();
        skirtGeo.dispose();
    }

    // ---- 4. Optional Structure: Hero Solitaire Diamond Ring & Showcase Orbit ----
    const ringCenterY = slotTopY + L.rRing * 0.72;
    if (hasShowcaseRing) {
        const ringBand = markNamedPart(makeMesh(
            'ring_gold_band',
            new THREE.TorusGeometry(L.rRing, L.rBand, lodSeg(14, 10), lodSeg(32, 20)),
            matMetal
        ));
        ringBand.position.set(0, ringCenterY, 0);
        cushionGroup.add(ringBand);

        const crownY = ringCenterY + L.rRing + 0.018 * S;
        for (const sx of [-1, 1]) {
            const shPts = [
                [sx * L.rRing * 0.74, ringCenterY + L.rRing * 0.64, 0],
                [sx * L.rRing * 0.44, ringCenterY + L.rRing * 0.94, 0],
                [sx * 0.048 * S, crownY + 0.012 * S, 0]
            ];
            const shoulder = makeMesh(
                `ring_cathedral_${sx > 0 ? 'l' : 'r'}`,
                makeTaperedTube(shPts, [0.020 * S, 0.016 * S, 0.013 * S], lodSeg(12, 8), lodSeg(8, 6)),
                matMetal
            );
            cushionGroup.add(shoulder);
        }

        const galleryGeo = makeLatheProfile([
            [0, 0],
            [0.048 * S, 0],
            [0.068 * S, 0.026 * S],
            [0.076 * S, 0.056 * S],
            [0.060 * S, 0.062 * S],
            [0, 0.056 * S]
        ], lodSeg(16, 10));
        const gallery = markNamedPart(makeMesh('ring_gallery_basket', galleryGeo, matMetal));
        gallery.position.set(0, crownY - 0.012 * S, 0);
        cushionGroup.add(gallery);
        galleryGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i + 0.5) * Math.PI * 0.5;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const prongPts = [
                [ca * 0.052 * S, crownY + 0.008 * S, sa * 0.052 * S],
                [ca * 0.096 * S, crownY + 0.072 * S, sa * 0.096 * S],
                [ca * 0.078 * S, crownY + 0.128 * S, sa * 0.078 * S]
            ];
            const prong = makeMesh(
                `ring_prong_${i + 1}`,
                makeTaperedTube(prongPts, [0.013 * S, 0.011 * S, 0.009 * S], lodSeg(10, 6), lodSeg(6, 5)),
                matMetal
            );
            cushionGroup.add(prong);
        }

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cushionGroup, [0, crownY + 0.088 * S, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.75 }
        }));
        const gemProfile = makeLatheProfile([
            [0, -L.rGem * 0.78],
            [L.rGem * 0.56, -L.rGem * 0.34],
            [L.rGem, 0.0],
            [L.rGem * 0.96, L.rGem * 0.12],
            [L.rGem * 0.58, L.rGem * 0.42],
            [0, L.rGem * 0.42]
        ], 10);
        const heroGem = markNamedPart(makeMesh('ring_hero_diamond', bakeConvexEdgeHighlight(makeFaceted(gemProfile)), matGem, false));
        corePivot.add(heroGem);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', cushionGroup, [0, crownY + 0.05 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.011 * S, 8, lodSeg(32, 20));
        const orbitRing = makeMesh('showcase_orbit_halo', orbitGeo, matMetal, false);
        orbitRing.rotation.set(0.42, 0, -0.24);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        orbitGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
        for (const sx of [-1, 1]) {
            const spark = makeMesh(`showcase_orbit_spark_${sx > 0 ? 'l' : 'r'}`, sparkGeo, matLed, false);
            spark.position.set(sx * L.rOrbit * 0.96, sx * 0.075 * S, 0);
            spark.userData.allowFloat = true;
            ringPivot.add(spark);
        }
        sparkGeo.dispose();
    }

    // ---- 5. Sockets & Analytical Collider ----
    addSocket('ring_mount', cushionGroup, [0, slotTopY + 0.01 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    const labelY = trayFloorY + L.cushH + (hasShowcaseRing ? L.rRing * 2.2 + 0.24 * S : 0.22 * S);
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_ring_cushion_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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