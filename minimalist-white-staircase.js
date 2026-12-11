// Asset: minimalist_white_staircase | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Minimalist 2m-locked architectural white staircase with cantilevered treads, sloped glass/slat balustrades, and recessed LED coves.

export const meta = {
    id: 'minimalist_white_staircase',
    name: 'Minimalist White Staircase',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'architectural_elevation'],
    sceneTags: ['minimalist', 'white', 'staircase', 'modular', 'modern', 'interior', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gallery_white', options: ['gallery_white', 'warm_alabaster', 'nordic_concrete'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.0, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 10, min: 8, max: 12, step: 2 },
        balustradeStyle: { type: 'select', group: 'structure', default: 'glass_rail', options: ['glass_rail', 'slat_screen', 'open_floating'] },
        hasUnderStorage: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Gallery Glass Staircase',
            values: { colorway: 'gallery_white', accentColor: '', stairHeight: 2.4, stepCount: 10, balustradeStyle: 'glass_rail', hasUnderStorage: false, nightMode: false }
        },
        compact_min: {
            label: 'Low Floating Flight',
            values: { colorway: 'gallery_white', accentColor: '', stairHeight: 1.8, stepCount: 8, balustradeStyle: 'open_floating', hasUnderStorage: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Alabaster Atrium',
            values: { colorway: 'warm_alabaster', accentColor: '', stairHeight: 3.0, stepCount: 12, balustradeStyle: 'glass_rail', hasUnderStorage: true, nightMode: false }
        },
        night_or_state: {
            label: 'Warm Cove Night Glow',
            values: { colorway: 'gallery_white', accentColor: '#FFCE8A', stairHeight: 2.4, stepCount: 10, balustradeStyle: 'glass_rail', hasUnderStorage: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Nordic Slat Screen',
            values: { colorway: 'nordic_concrete', accentColor: '#7CE4FF', stairHeight: 2.6, stepCount: 10, balustradeStyle: 'slat_screen', hasUnderStorage: true, nightMode: false }
        }
    },
    relatedAssets: [
        'minimalist_white_gallery_wall',
        'minimalist_glass_mezzanine_floor',
        'minimalist_floating_bookshelf',
        'minimalist_recessed_arch_doorway'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gallery_white', 'warm_alabaster', 'nordic_concrete'], 'gallery_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 1.8, 3.0, 2.4);
    const stepCount = clampInt(options.stepCount, 8, 12, 10);
    const balustradeStyle = pick(options.balustradeStyle, ['glass_rail', 'slat_screen', 'open_floating'], 'glass_rail');
    const hasUnderStorage = options.hasUnderStorage !== undefined ? Boolean(options.hasUnderStorage) : false;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, balustradeStyle, hasUnderStorage, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        gallery_white: {
            plaster: '#F4F5F7',
            trim: '#E3E6EC',
            oak: '#D6B892',
            metal: '#B8C2CC',
            glass: '#CFEAF5',
            led: '#FFE0A6'
        },
        warm_alabaster: {
            plaster: '#F5EFE6',
            trim: '#E4DACB',
            oak: '#C49A6C',
            metal: '#C7B59B',
            glass: '#D9EDE8',
            led: '#FFD088'
        },
        nordic_concrete: {
            plaster: '#DCE0E5',
            trim: '#C1C7D0',
            oak: '#B99268',
            metal: '#7D8794',
            glass: '#BFDDF0',
            led: '#8CE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gallery_white;
    const ledHex = resolveHex(accentColor, pal.led);

    const stairW = 2.0;
    const stairD = 2.4;
    const halfD = stairD * 0.5;
    const baseH = 0.068;
    const landingD = 0.58;
    const landingThick = 0.14;
    const zFront = halfD - 0.06;
    const zLandingFront = -halfD + landingD;
    const runSpan = zFront - zLandingFront;
    const stepRise = (stairHeight - baseH) / stepCount;
    const stepRun = runSpan / stepCount;
    const cheekX = 0.915;
    const cheekThick = 0.082;
    const treadW = 1.74;
    const railH = 0.92;
    const rRail = 0.022;
    const rPuck = 0.024;
    const rPost = 0.015;

    const L = strictLayout({
        stairW,
        stairD,
        halfD,
        stairH: stairHeight,
        baseH,
        landingD,
        landingThick,
        zFront,
        zLandingFront,
        runSpan,
        stepCount,
        stepRise,
        stepRun,
        cheekX,
        cheekThick,
        treadW,
        railH,
        rRail,
        rPuck,
        rPost,
        rampSlopeRad: Math.atan2(stairHeight - baseH, runSpan),
        smoothness: roleProfile.smoothness || 2.5
    });

    const matPlaster = makeMat('mat_stair_plaster', 'primary_surface', {
        color: pal.plaster,
        roughness: 0.85,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.14,
        weathering: 'none',
        aoYRange: [0, L.stairH]
    });
    const matTrim = makeMat('mat_stair_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.58,
        metalness: 0.06,
        weathering: 'none',
        aoYRange: [0, L.stairH]
    });
    const matOak = makeMat('mat_stair_oak', 'wood_natural', {
        color: pal.oak,
        roughness: 0.68,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        normalScale: 0.22,
        weathering: 'none'
    });
    const matMetal = makeMat('mat_stair_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.9,
        weathering: 'none'
    });
    const matGlass = makeMat('mat_stair_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matLed = makeMat('mat_stair_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.18,
        metalness: 0.04,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_stair_plaque_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C8CED6';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#2B313B';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('L2', w * 0.5, h * 0.40, w * 0.78);
        ctx2d.fillStyle = '#6B7482';
        ctx2d.font = '600 28px sans-serif';
        ctx2d.fillText('GALLERY', w * 0.5, h * 0.72, w * 0.80);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gallery_white;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_stair_plaster) matByName.mat_stair_plaster.color.set(p.plaster);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_oak) matByName.mat_stair_oak.color.set(p.oak);
        if (matByName.mat_stair_metal) matByName.mat_stair_metal.color.set(p.metal);
        if (matByName.mat_stair_glass) matByName.mat_stair_glass.color.set(p.glass);
        if (matByName.mat_stair_led) {
            matByName.mat_stair_led.color.set(lHex);
            setDayEmissive(matByName.mat_stair_led, lHex, 0.14);
            setNightEmissive(matByName.mat_stair_led, lHex, 1.45);
        }
    });

    // 1. Primary 2.000m Grid-Locked Base Plinth & Upper Landing Slab (flatAxes: ['x'])
    const basePlinth = markNamedPart(makeMesh(
        'stair_base_plinth',
        makeRoundedBox(L.stairW, L.baseH, L.stairD, 0.008, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matPlaster
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const frontRevealStrip = makeMesh(
        'stair_front_threshold_strip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stairW - 0.016, 0.014, 0.036, 0.004, 1, 2.6)),
        matMetal
    );
    frontRevealStrip.position.set(0, L.baseH + 0.005, L.halfD - 0.026);
    animGroup.add(frontRevealStrip);

    const upperLanding = markNamedPart(makeMesh(
        'stair_upper_landing',
        makeRoundedBox(L.stairW, L.landingThick, L.landingD, 0.010, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matPlaster
    ));
    upperLanding.position.set(0, L.stairH - L.landingThick * 0.5, -L.halfD + L.landingD * 0.5);
    animGroup.add(upperLanding);

    const landingEdgeTrim = makeMesh(
        'stair_landing_nosing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stairW - 0.016, 0.014, 0.026, 0.004, 1, 2.6)),
        matMetal
    );
    landingEdgeTrim.position.set(0, L.stairH - 0.005, L.zLandingFront + 0.006);
    animGroup.add(landingEdgeTrim);

    const rearColumnH = L.stairH - L.landingThick + 0.02;
    const rearSupportGeo = makeRoundedBox(0.11, rearColumnH, 0.11, 0.012, 2, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rearCol = markNamedPart(makeMesh(`stair_rear_column_${tag}`, rearSupportGeo, matTrim));
        rearCol.position.set(sgn * (L.cheekX - 0.02), L.baseH - 0.01 + rearColumnH * 0.5, -L.halfD + 0.085);
        animGroup.add(rearCol);
    }
    rearSupportGeo.dispose();

    const rearCrossBeam = makeMesh(
        'stair_rear_cross_beam',
        makeRoundedBox(L.treadW + 0.08, 0.085, 0.085, 0.010, 2, 2.6),
        matTrim
    );
    rearCrossBeam.position.set(0, L.stairH - L.landingThick - 0.036, -L.halfD + 0.085);
    animGroup.add(rearCrossBeam);

    // 2. Sculpted Central Mono-Stringer Spine & Side Cheek Stringers
    const spineStartY = L.baseH + 0.03;
    const spineEndY = L.stairH - L.landingThick - 0.02;
    const spineStartZ = L.zFront - 0.08;
    const spineEndZ = L.zLandingFront - 0.06;
    const spineLen = Math.hypot(spineEndY - spineStartY, spineStartZ - spineEndZ);
    const spineMidY = (spineStartY + spineEndY) * 0.5;
    const spineMidZ = (spineStartZ + spineEndZ) * 0.5;

    const monoSpine = markNamedPart(makeMesh(
        'stair_central_mono_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.14, spineLen + 0.10, 0.014, 2, 2.5)),
        matTrim
    ));
    monoSpine.position.set(0, spineMidY - 0.06, spineMidZ);
    monoSpine.rotation.x = L.rampSlopeRad;
    animGroup.add(monoSpine);

    const spineSteelFlange = makeMesh(
        'stair_spine_steel_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.024, spineLen + 0.04, 0.005, 1, 2.6)),
        matMetal
    );
    spineSteelFlange.position.set(0, spineMidY - 0.132, spineMidZ);
    spineSteelFlange.rotation.x = L.rampSlopeRad;
    animGroup.add(spineSteelFlange);

    const cheekPts = [
        [L.zFront, L.baseH - 0.01],
        [L.zFront, L.baseH + L.stepRise + 0.06],
        [L.zLandingFront, L.stairH],
        [-L.halfD + 0.02, L.stairH],
        [-L.halfD + 0.02, L.stairH - L.landingThick - 0.08],
        [L.zLandingFront + 0.04, L.stairH - L.landingThick - 0.08],
        [L.zFront - 0.24, L.baseH - 0.01]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.008, {
        axis: 'x',
        cornerRadius: 0.010,
        bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`stair_cheek_stringer_${tag}`, cheekGeo, matPlaster));
        cheek.position.set(sgn * L.cheekX, 0, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 3. Cantilevered Minimalist Treads, Shadow-Gap Risers, Metal Nosings & Localized LED Coves
    const treadThick = 0.056;
    const treadDepth = L.stepRun + 0.036;
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.treadW, treadThick, treadDepth, 0.009, 2, L.smoothness));
    const riserH = Math.max(0.06, L.stepRise - treadThick + 0.018);
    const riserGeo = makeRoundedBox(L.treadW - 0.14, riserH, 0.052, 0.006, 1, 2.5);
    const nosingGeo = makeRoundedBox(L.treadW - 0.06, 0.008, 0.016, 0.002, 1, 2.6);
    const ledGeo = makeRoundedBox(L.treadW - 0.18, 0.009, 0.011, 0.002, 1, 2.4);

    for (let i = 0; i < L.stepCount; i++) {
        const stepTopY = L.baseH + (i + 1) * L.stepRise;
        const treadCenterZ = L.zFront - (i + 0.5) * L.stepRun;

        const tread = makeMesh(`stair_tread_${i + 1}`, treadGeo, matPlaster);
        tread.position.set(0, stepTopY - treadThick * 0.5, treadCenterZ);
        if (i === 0 || i === L.stepCount - 1) markNamedPart(tread);
        animGroup.add(tread);

        const riser = makeMesh(`stair_riser_shadow_${i + 1}`, riserGeo, matTrim);
        riser.position.set(0, stepTopY - treadThick - riserH * 0.5 + 0.009, treadCenterZ - L.stepRun * 0.36);
        animGroup.add(riser);

        const nosing = makeMesh(`stair_nosing_inlay_${i + 1}`, nosingGeo, matMetal);
        nosing.position.set(0, stepTopY + 0.001, treadCenterZ + treadDepth * 0.5 - 0.022);
        animGroup.add(nosing);

        const ledStrip = makeMesh(`stair_led_cove_${i + 1}`, ledGeo, matLed, false);
        ledStrip.position.set(0, stepTopY - treadThick - 0.005, treadCenterZ + treadDepth * 0.5 - 0.026);
        animGroup.add(ledStrip);
    }
    treadGeo.dispose();
    riserGeo.dispose();
    nosingGeo.dispose();
    ledGeo.dispose();

    // 4. Balustrade Structural Variants (glass_rail | slat_screen | open_floating)
    const railTopFrontY = L.baseH + L.stepRise + L.railH;
    const railTopLandY = L.stairH + L.railH;

    if (balustradeStyle === 'glass_rail') {
        const glassPts = [
            [L.zFront - 0.02, L.baseH + L.stepRise - 0.02],
            [L.zFront - 0.02, railTopFrontY - 0.04],
            [L.zLandingFront, railTopLandY - 0.04],
            [-L.halfD + 0.03, railTopLandY - 0.04],
            [-L.halfD + 0.03, L.stairH - 0.06],
            [L.zLandingFront, L.stairH - 0.06]
        ];
        const glassGeo = makeBeveledExtrude(glassPts, 0.018, 0.003, { axis: 'x', cornerRadius: 0.006, bevelSegments: 1 });
        const puckGeo = new THREE.CylinderGeometry(L.rPuck, L.rPuck, 0.056, 12);
        puckGeo.rotateZ(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const glassX = sgn * (L.cheekX + 0.052);
            const glassPanel = markNamedPart(makeMesh(`balustrade_glass_${tag}`, glassGeo, matGlass, false));
            glassPanel.position.set(glassX, 0, 0);
            animGroup.add(glassPanel);

            const railPts = [
                [sgn * (L.cheekX + 0.052), railTopFrontY, L.zFront - 0.01],
                [sgn * (L.cheekX + 0.052), railTopLandY, L.zLandingFront],
                [sgn * (L.cheekX + 0.052), railTopLandY, -L.halfD + 0.04]
            ];
            const handrailGeo = makeTaperedTube(railPts, L.rRail, 18, 10, { profile: 'round', capEnds: true });
            const handrail = markNamedPart(makeMesh(`balustrade_handrail_${tag}`, handrailGeo, matOak));
            animGroup.add(handrail);
            handrailGeo.dispose();

            for (let k = 0; k < 4; k++) {
                const t = 0.12 + k * 0.28;
                const pz = L.zFront - t * L.runSpan;
                const py = L.baseH + L.stepRise + t * (L.stairH - L.baseH - L.stepRise) - 0.04;
                const puck = makeMesh(`glass_standoff_${tag}_${k + 1}`, puckGeo, matMetal);
                puck.position.set(sgn * (L.cheekX + 0.034), py, pz);
                animGroup.add(puck);
            }

            const rearPuck = makeMesh(`glass_standoff_rear_${tag}`, puckGeo, matMetal);
            rearPuck.position.set(sgn * (L.cheekX + 0.034), L.stairH - 0.045, -L.halfD + 0.18);
            animGroup.add(rearPuck);
        }
        glassGeo.dispose();
        puckGeo.dispose();
    } else if (balustradeStyle === 'slat_screen') {
        const slatCount = 8;
        const shoeGeo = makeRoundedBox(0.044, 0.028, 0.056, 0.004, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const slatX = sgn * L.cheekX;

            const topRailPts = [
                [slatX, railTopFrontY, L.zFront - 0.02],
                [slatX, railTopLandY, L.zLandingFront],
                [slatX, railTopLandY, -L.halfD + 0.04]
            ];
            const headerRail = markNamedPart(makeMesh(
                `slat_header_rail_${tag}`,
                makeTaperedTube(topRailPts, 0.028, 16, 8, { profile: 'rect', aspect: 0.72, capEnds: true }),
                matOak
            ));
            animGroup.add(headerRail);

            for (let k = 0; k < slatCount; k++) {
                const u = k / (slatCount - 1);
                const sz = (L.zFront - 0.08) - u * (L.stairD - 0.24);
                const baseY = sz > L.zLandingFront
                    ? L.baseH + L.stepRise + ((L.zFront - sz) / L.runSpan) * (L.stairH - L.baseH - L.stepRise)
                    : L.stairH;
                const topY = sz > L.zLandingFront
                    ? railTopFrontY + ((L.zFront - sz) / L.runSpan) * (railTopLandY - railTopFrontY)
                    : railTopLandY;
                const slatH = Math.max(0.24, topY - baseY + 0.02);

                const slat = makeMesh(`balustrade_slat_${tag}_${k + 1}`, makeRoundedBox(0.032, slatH, 0.044, 0.005, 1, 2.6), matOak);
                slat.position.set(slatX, baseY + slatH * 0.5 - 0.015, sz);
                if (k === 0) markNamedPart(slat);
                animGroup.add(slat);

                const shoe = makeMesh(`slat_shoe_${tag}_${k + 1}`, shoeGeo, matMetal);
                shoe.position.set(slatX, baseY + 0.006, sz);
                animGroup.add(shoe);
            }
        }
        shoeGeo.dispose();
    } else {
        // open_floating: sleek single-side minimalist gallery wall-side rail on +X + low curb inlays
        const railX = L.cheekX + 0.04;
        const railPts = [
            [railX, railTopFrontY - 0.06, L.zFront - 0.04],
            [railX, railTopLandY - 0.06, L.zLandingFront],
            [railX, railTopLandY - 0.06, -L.halfD + 0.06]
        ];
        const floatRail = markNamedPart(makeMesh(
            'floating_gallery_handrail',
            makeTaperedTube(railPts, L.rRail * 0.92, 18, 10, { profile: 'round', capEnds: true }),
            matMetal
        ));
        animGroup.add(floatRail);

        const postAnchors = [
            [[L.cheekX, L.baseH + L.stepRise + 0.02, L.zFront - 0.08], [railX, railTopFrontY - 0.06, L.zFront - 0.08]],
            [[L.cheekX, (L.baseH + L.stairH) * 0.5, (L.zFront + L.zLandingFront) * 0.5], [railX, (railTopFrontY + railTopLandY) * 0.5 - 0.06, (L.zFront + L.zLandingFront) * 0.5]],
            [[L.cheekX, L.stairH - 0.01, L.zLandingFront], [railX, railTopLandY - 0.06, L.zLandingFront]],
            [[L.cheekX, L.stairH - 0.01, -L.halfD + 0.12], [railX, railTopLandY - 0.06, -L.halfD + 0.12]]
        ];
        for (let i = 0; i < postAnchors.length; i++) {
            makeStrutBetween(`floating_rail_post_${i + 1}`, postAnchors[i][0], postAnchors[i][1], L.rPost, matMetal, {
                embed: 0.016,
                radialSeg: 8,
                parent: animGroup
            });
        }
    }

    // 5. Optional Under-Stair Minimalist Architectural Bench & Storage Alcove
    if (hasUnderStorage) {
        const cabW = L.treadW - 0.06;
        const cabH = Math.max(0.86, L.stairH - L.landingThick - L.baseH - 0.16);
        const cabD = 0.92;
        const cabZ = -L.halfD + cabD * 0.5 + 0.06;

        const cabinetShell = markNamedPart(makeMesh(
            'understair_cabinet_alcove',
            makeRecessedPanel(cabW, cabH, cabD, 0.09, 0.34, 0.008, { upAxis: '-z' }),
            matPlaster
        ));
        cabinetShell.position.set(0, L.baseH + cabH * 0.5 - 0.008, cabZ);
        animGroup.add(cabinetShell);

        const benchSeat = markNamedPart(makeMesh(
            'understair_oak_bench',
            bakeConvexEdgeHighlight(makeRoundedBox(cabW - 0.20, 0.056, 0.36, 0.010, 2, 2.5)),
            matOak
        ));
        benchSeat.position.set(0, L.baseH + 0.42, -L.halfD + 0.24);
        animGroup.add(benchSeat);

        const kickPlate = makeMesh(
            'understair_toe_kick',
            makeRoundedBox(cabW - 0.08, 0.08, cabD - 0.06, 0.006, 1, 2.5),
            matMetal
        );
        kickPlate.position.set(0, L.baseH + 0.04, cabZ);
        animGroup.add(kickPlate);

        const dividerGeo = makeRoundedBox(0.014, cabH - 0.14, 0.018, 0.003, 1, 2.4);
        for (const dx of [-0.36, 0.36]) {
            const groove = makeMesh(`understair_door_reveal_${dx > 0 ? 'l' : 'r'}`, dividerGeo, matTrim);
            groove.position.set(dx, L.baseH + cabH * 0.5, cabZ + cabD * 0.5 + 0.004);
            animGroup.add(groove);
        }
        dividerGeo.dispose();
    } else {
        // Sculpted rear underside structural cross-ribs for open architectural back-3/4 silhouette
        const ribGeo = makeRoundedBox(L.treadW - 0.12, 0.048, 0.052, 0.006, 1, 2.6);
        for (let r = 0; r < 3; r++) {
            const t = 0.28 + r * 0.26;
            const rz = L.zFront - t * L.runSpan;
            const ry = spineStartY + t * (spineEndY - spineStartY) - 0.02;
            const rib = makeMesh(`stair_under_rib_${r + 1}`, ribGeo, matMetal);
            rib.position.set(0, ry, rz);
            animGroup.add(rib);
        }
        ribGeo.dispose();
    }

    // 6. Unobstructed Minimalist Architectural Floor-Level Plaque Decal
    const plaqueHost = markNamedPart(makeMesh(
        'stair_level_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, 0.018, 0.004, 1, 2.6)),
        matMetal
    ));
    plaqueHost.position.set(L.cheekX, L.baseH + 0.15, L.zFront + 0.009);
    animGroup.add(plaqueHost);

    mountSurfaceDecal('stair_level_plaque_face', plaqueHost, plaqueDecalMat, [0.12, 0.12], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 7. Standard 2m Modular Snap Sockets & Analytical OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, L.baseH, L.halfD], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_stair_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0],
        halfExtents: [L.stairW * 0.5, L.baseH * 0.5, L.halfD],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.baseH + L.stairH) * 0.5 - 0.04, (L.zFront + L.zLandingFront) * 0.5],
        rot: [L.rampSlopeRad, 0, 0],
        halfExtents: [L.stairW * 0.49, 0.12, Math.hypot(L.stairH - L.baseH, L.runSpan) * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_landing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.stairH - L.landingThick * 0.5, -L.halfD + L.landingD * 0.5],
        halfExtents: [L.stairW * 0.5, L.landingThick * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}