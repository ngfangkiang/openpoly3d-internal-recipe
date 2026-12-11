// Asset: modular_ancient_stone_step | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Seamless Grid-Locked Ancient Stone Stair Module

export const meta = {
    id: 'modular_ancient_stone_step',
    name: 'Modular Ancient Stone Step',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stair', 'tiling_architecture'],
    sceneTags: ['dungeon', 'ancient', 'stone', 'step', 'stairs', 'modular', 'ruin', 'temple'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_basalt', options: ['ancient_basalt', 'temple_sandstone', 'mossy_granite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        riseHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasCheekWalls: { type: 'boolean', group: 'structure', default: true },
        hasRuneBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ancient Basalt Steps', values: { colorway: 'ancient_basalt', accentColor: '', riseHeight: 1.0, stepCount: 4, hasCheekWalls: true, hasRuneBraziers: true, nightMode: false } },
        compact_min: { label: 'Bare Low Steps', values: { colorway: 'ancient_basalt', accentColor: '', riseHeight: 0.8, stepCount: 3, hasCheekWalls: false, hasRuneBraziers: false, nightMode: false } },
        grand_max: { label: 'Grand Sandstone Ascent', values: { colorway: 'temple_sandstone', accentColor: '', riseHeight: 1.2, stepCount: 5, hasCheekWalls: true, hasRuneBraziers: true, nightMode: false } },
        night_or_state: { label: 'Arcane Lit Night Steps', values: { colorway: 'ancient_basalt', accentColor: '#00E5FF', riseHeight: 1.0, stepCount: 5, hasCheekWalls: true, hasRuneBraziers: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Open Temple Steps', values: { colorway: 'mossy_granite', accentColor: '#3FB950', riseHeight: 1.0, stepCount: 4, hasCheekWalls: false, hasRuneBraziers: true, nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'ancient_stone_pillar_2m', 'dungeon_rune_floor_tile', 'temple_brazier_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_basalt', 'temple_sandstone', 'mossy_granite'], 'ancient_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const riseHeight = clamp(options.riseHeight, 0.8, 1.2, 1.0);
    const stepCount = clampInt(options.stepCount, 3, 5, 4);
    const hasCheekWalls = options.hasCheekWalls !== undefined ? Boolean(options.hasCheekWalls) : true;
    const hasRuneBraziers = options.hasRuneBraziers !== undefined ? Boolean(options.hasRuneBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, riseHeight, stepCount, hasCheekWalls, hasRuneBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ancient_basalt: { stone: '#68707D', trim: '#4A515E', paver: '#7A8391', moss: '#4C7A49', bronze: '#C79647', iron: '#363D47', rune: '#FF9E2C' },
        temple_sandstone: { stone: '#C6AA7E', trim: '#947A56', paver: '#D4BC94', moss: '#68824B', bronze: '#D4A24C', iron: '#433E39', rune: '#FF9E2C' },
        mossy_granite: { stone: '#616E66', trim: '#45514A', paver: '#76847A', moss: '#3E7B47', bronze: '#B8924E', iron: '#313936', rune: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.ancient_basalt;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        plinthH: 0.08,
        riseH: riseHeight,
        steps: stepCount,
        nosingH: 0.064,
        nosingOverhang: 0.024,
        cheekW: 0.21,
        cheekInsetX: 0.008,
        cheekExtraH: 0.26,
        newelW: 0.24,
        aoMaxY: riseHeight + 0.56
    });

    const matStone = makeMat('mat_step_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.aoMaxY]
    });
    const matTrim = makeMat('mat_step_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.aoMaxY]
    });
    const matPaver = makeMat('mat_step_paver', 'stone_mineral', {
        color: pal.paver,
        roughness: 0.86,
        metalness: 0.03,
        microKind: 'stone',
        aoYRange: [0, L.aoMaxY]
    });
    const matMoss = makeMat('mat_step_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'bark',
        aoYRange: [0, L.aoMaxY]
    });
    const matBronze = makeMat('mat_step_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matIron = makeMat('mat_step_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matRune = makeMat('mat_step_rune', 'emissive_core', {
        color: runeHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.55 : 0.3,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.3,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalMedallion = makeCanvasDecal('decal_step_medallion', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B352E';
        ctx.lineWidth = w * 0.038;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#C79647';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.82, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#4A433A';
        ctx.lineWidth = w * 0.022;
        for (let k = 0; k < 8; k++) {
            const a = (k * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rOuter * 0.34, cy + Math.sin(a) * rOuter * 0.34);
            ctx.lineTo(cx + Math.cos(a) * rOuter * 0.78, cy + Math.sin(a) * rOuter * 0.78);
            ctx.stroke();
        }
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        for (let k = 0; k < 4; k++) {
            const a = (k * Math.PI) / 2 + Math.PI / 4;
            const px = cx + Math.cos(a) * rOuter * 0.42;
            const py = cy + Math.sin(a) * rOuter * 0.42;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.72,
        metalness: 0.18,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.06,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_basalt;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_step_stone) matByName.mat_step_stone.color.set(p.stone);
        if (matByName.mat_step_trim) matByName.mat_step_trim.color.set(p.trim);
        if (matByName.mat_step_paver) matByName.mat_step_paver.color.set(p.paver);
        if (matByName.mat_step_moss) matByName.mat_step_moss.color.set(p.moss);
        if (matByName.mat_step_bronze) matByName.mat_step_bronze.color.set(p.bronze);
        if (matByName.mat_step_iron) matByName.mat_step_iron.color.set(p.iron);
        if (matByName.mat_step_rune) {
            matByName.mat_step_rune.color.set(r);
            setDayEmissive(matByName.mat_step_rune, r, 0.3);
            setNightEmissive(matByName.mat_step_rune, r, 1.55);
        }
        if (matByName.decal_step_medallion) {
            setDayEmissive(matByName.decal_step_medallion, r, 0.06);
            setNightEmissive(matByName.decal_step_medallion, r, 0.45);
        }
    });

    // 1. Primary 2.000m Grid-Locked Foundation Plinth (flat X mating faces)
    const plinth = markNamedPart(makeMesh(
        'step_foundation_plinth',
        makeRoundedBox(L.tileW, L.plinthH, L.tileD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Non-Overlapping Stepped Stone Columns, Bullnose Treads, Flagstone Pavers & Bronze Clamps
    const treadDepth = L.tileD / L.steps;
    const stepRise = (L.riseH - L.plinthH) / L.steps;
    const usableWalkW = hasCheekWalls ? (L.tileW - L.cheekW * 2 - 0.06) : (L.tileW - 0.16);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.036, 0.056, 0.008, 1, 2.6));
    let topTreadMesh = null;

    for (let i = 0; i < L.steps; i++) {
        const stepTopY = L.plinthH + stepRise * (i + 1);
        const bodyH = Math.max(0.06, stepTopY - L.nosingH - L.plinthH);
        const zFront = L.tileD * 0.5 - treadDepth * i;
        const zRear = zFront - treadDepth;
        const zCenter = (zFront + zRear) * 0.5;
        const colD = Math.max(0.08, treadDepth - 0.004);

        const colMesh = markNamedPart(makeMesh(
            `step_riser_col_${i + 1}`,
            makeRoundedBox(L.tileW, bodyH, colD, 0.01, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matStone
        ));
        colMesh.position.set(0, L.plinthH + bodyH * 0.5, zCenter);
        animGroup.add(colMesh);

        const isTopStep = i === L.steps - 1;
        const treadD = colD + L.nosingOverhang;
        const treadZ = zCenter + L.nosingOverhang * 0.5;
        const treadMesh = markNamedPart(makeMesh(
            `step_tread_slab_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.tileW, L.nosingH, treadD, 0.014, { segments: 2, smoothness: 2.4, flatAxes: ['x'] })),
            matTrim
        ));
        treadMesh.position.set(0, stepTopY - L.nosingH * 0.5, treadZ);
        animGroup.add(treadMesh);
        if (isTopStep) topTreadMesh = treadMesh;

        // Carved stone riser relief strip (inboard of cheek walls, proud +12mm on +Z face)
        const riserTrimW = usableWalkW * 0.86;
        const riserTrimH = Math.max(0.04, Math.min(bodyH * 0.62, 0.11));
        const riserTrim = makeMesh(
            `step_riser_relief_${i + 1}`,
            makeRoundedBox(riserTrimW, riserTrimH, 0.022, 0.006, 1, 2.5),
            matPaver
        );
        riserTrim.position.set(0, L.plinthH + bodyH * 0.5, zFront + 0.006);
        animGroup.add(riserTrim);

        // Chiseled flagstone pavers on each tread (subtle deterministic height/tilt anti-tiling rhythm)
        const paverCount = isTopStep ? 2 : 3;
        const paverSpanW = usableWalkW / paverCount;
        for (let k = 0; k < paverCount; k++) {
            const px = -usableWalkW * 0.5 + paverSpanW * (k + 0.5);
            const pw = paverSpanW - 0.045;
            const pd = Math.max(0.14, treadDepth * 0.62);
            const paverH = 0.022;
            const paver = makeMesh(
                `step_paver_${i + 1}_${k + 1}`,
                makeRoundedBox(pw, paverH, pd, 0.008, 1, 2.4),
                matPaver
            );
            paver.position.set(px + (rand() - 0.5) * 0.012, stepTopY + paverH * 0.5 - 0.011, treadZ - 0.01 + (rand() - 0.5) * 0.01);
            paver.rotation.set((rand() - 0.5) * 0.022, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.022);
            animGroup.add(paver);
        }

        // Chunky bronze wear-clamps anchoring tread corners
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const clampMesh = makeMesh(`step_clamp_${i + 1}_${tag}`, clampGeo, matBronze);
            clampMesh.position.set(sgn * (usableWalkW * 0.45), stepTopY - 0.014, zFront + L.nosingOverhang - 0.014);
            animGroup.add(clampMesh);
        }
    }
    clampGeo.dispose();

    // 3. Top Landing Carved Medallion Decal (unobstructed +Y host)
    if (topTreadMesh) {
        const medSize = Math.min(treadDepth * 0.74, 0.38);
        mountSurfaceDecal('top_landing_medallion', topTreadMesh, decalMedallion, [medSize, medSize], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.013,
            conformToSurface: 'auto'
        });
    }

    // 4. Back-3/4 Architectural Detail (Rear Retaining Wall Relief Bay, Buttresses & Ashlars)
    const rearH = L.riseH - L.plinthH - L.nosingH;
    const rearBay = markNamedPart(makeMesh(
        'rear_retaining_bay',
        makeRecessedPanel(1.06, Math.max(0.32, rearH * 0.72), 0.12, 0.08, 0.06, 0.01, { upAxis: '-z' }),
        matTrim
    ));
    rearBay.position.set(0, L.plinthH + rearH * 0.48, -L.tileD * 0.5 + 0.035);
    animGroup.add(rearBay);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, rearH + 0.04, 0.12, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = makeMesh(`rear_buttress_${tag}`, buttressGeo, matTrim);
        buttress.position.set(sgn * 0.68, L.plinthH + (rearH + 0.04) * 0.5, -L.tileD * 0.5 + 0.04);
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const rearAshlarCoords = [[-0.28, L.plinthH + rearH * 0.78], [0.24, L.plinthH + rearH * 0.52], [-0.14, L.plinthH + rearH * 0.24]];
    const ashlarGeo = makeRoundedBox(0.26, 0.11, 0.03, 0.008, 1, 2.5);
    for (let a = 0; a < rearAshlarCoords.length; a++) {
        const ashlar = makeMesh(`rear_ashlar_${a + 1}`, ashlarGeo, matPaver);
        ashlar.position.set(rearAshlarCoords[a][0], rearAshlarCoords[a][1], -L.tileD * 0.5 - 0.006);
        animGroup.add(ashlar);
    }
    ashlarGeo.dispose();

    // 5. Optional Flanking Carved Stone Cheek Walls & Newel Pillars (strictly inset |x| <= 0.992m)
    const cheekCenterX = L.tileW * 0.5 - L.cheekInsetX - L.cheekW * 0.5;
    const newelTopYFront = L.plinthH + stepRise + L.cheekExtraH + 0.12;
    const newelTopYRear = L.riseH + L.cheekExtraH + 0.14;

    if (hasCheekWalls) {
        const slopeProfile = [
            [-0.96, L.plinthH - 0.01],
            [0.96, L.plinthH - 0.01],
            [0.96, L.plinthH + stepRise + L.cheekExtraH],
            [-0.96, L.riseH + L.cheekExtraH]
        ];
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slopeProfile, L.cheekW, 0.014, { axis: 'x', cornerRadius: 0.014, bevelSegments: 2 }));
        const frontNewelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW - 0.02, newelTopYFront - L.plinthH + 0.02, L.newelW, 0.016, 2, 2.4));
        const rearNewelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW - 0.02, newelTopYRear - L.plinthH + 0.02, L.newelW, 0.016, 2, 2.4));
        const collarGeo = makeRoundedBox(L.newelW, 0.048, L.newelW + 0.02, 0.01, 1, 2.6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cheek = markNamedPart(makeMesh(`cheek_wall_${tag}`, cheekGeo, matStone));
            cheek.position.set(sgn * cheekCenterX, 0, 0);
            animGroup.add(cheek);

            const frontNewel = markNamedPart(makeMesh(`newel_front_${tag}`, frontNewelGeo, matTrim));
            frontNewel.position.set(sgn * cheekCenterX, L.plinthH + (newelTopYFront - L.plinthH) * 0.5 - 0.01, 0.84);
            animGroup.add(frontNewel);

            const rearNewel = markNamedPart(makeMesh(`newel_rear_${tag}`, rearNewelGeo, matTrim));
            rearNewel.position.set(sgn * cheekCenterX, L.plinthH + (newelTopYRear - L.plinthH) * 0.5 - 0.01, -0.84);
            animGroup.add(rearNewel);

            const frontCollar = makeMesh(`newel_collar_front_${tag}`, collarGeo, matBronze);
            frontCollar.position.set(sgn * cheekCenterX, newelTopYFront - 0.04, 0.84);
            const rearCollar = makeMesh(`newel_collar_rear_${tag}`, collarGeo, matBronze);
            rearCollar.position.set(sgn * cheekCenterX, newelTopYRear - 0.04, -0.84);
            animGroup.add(frontCollar, rearCollar);

            // Recessed inner bronze-framed rune frieze on cheek wall inner face
            const innerFace = sgn > 0 ? '-x' : '+x';
            const frieze = makeMesh(
                `cheek_frieze_${tag}`,
                makeRecessedPanel(0.05, 0.22, 0.92, 0.04, 0.025, 0.008, { upAxis: innerFace }),
                matTrim
            );
            frieze.position.set(sgn * (cheekCenterX - L.cheekW * 0.5 + 0.01), (L.plinthH + L.riseH) * 0.5 + 0.14, 0);
            animGroup.add(frieze);
        }
        cheekGeo.dispose();
        frontNewelGeo.dispose();
        rearNewelGeo.dispose();
        collarGeo.dispose();
    }

    // 6. Optional Corner Rune Braziers & Glow Strips (mounts on rear newels or upper landing plinths)
    if (hasRuneBraziers) {
        const bowlGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.088, 0.0],
            [0.095, 0.032],
            [0.068, 0.058],
            [0.118, 0.125],
            [0.124, 0.155],
            [0.092, 0.158],
            [0.072, 0.115],
            [0.0, 0.115]
        ], 12);
        const rimGeo = new THREE.TorusGeometry(0.118, 0.016, 8, 16);
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));
        const baseY = hasCheekWalls ? (newelTopYRear - 0.012) : (L.riseH - 0.012);
        const brazierX = hasCheekWalls ? cheekCenterX : 0.82;
        const brazierZ = -0.84;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bowl = markNamedPart(makeMesh(`rune_brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(sgn * brazierX, baseY, brazierZ);
            animGroup.add(bowl);

            const rim = makeMesh(`rune_brazier_rim_${tag}`, rimGeo, matBronze);
            rim.rotation.x = Math.PI * 0.5;
            rim.position.set(sgn * brazierX, baseY + 0.148, brazierZ);
            animGroup.add(rim);

            const core = markNamedPart(makeMesh(`rune_brazier_core_${tag}`, coreGeo, matRune, false));
            core.position.set(sgn * brazierX, baseY + 0.195, brazierZ);
            core.rotation.y = sgn * 0.4;
            animGroup.add(core);
        }
        bowlGeo.dispose();
        rimGeo.dispose();
        coreGeo.dispose();

        // Compact illuminated rune glyph inlay on the lowest front riser
        const runeFrame = makeMesh('front_rune_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.078, 0.028, 0.008, 1, 2.6)), matBronze);
        runeFrame.position.set(0, L.plinthH + stepRise * 0.45, L.tileD * 0.5 + 0.01);
        const runeGlow = makeMesh('front_rune_glyph', makeRoundedBox(0.24, 0.036, 0.018, 0.006, 1, 2.5), matRune, false);
        runeGlow.position.set(0, L.plinthH + stepRise * 0.45, L.tileD * 0.5 + 0.02);
        animGroup.add(runeFrame, runeGlow);
    }

    // 7. Tertiary Weathering: Sculpted Moss Tufts Embedded in Step Corners (strictly inboard of |x| <= 0.90m)
    const mossSpots = [
        [usableWalkW * 0.42, L.plinthH + stepRise - 0.008, L.tileD * 0.5 - treadDepth * 0.78],
        [-usableWalkW * 0.44, L.plinthH + stepRise * 2 - 0.008, L.tileD * 0.5 - treadDepth * 1.72],
        [usableWalkW * 0.38, L.riseH - 0.008, -L.tileD * 0.5 + treadDepth * 0.34],
        [-usableWalkW * 0.36, L.plinthH - 0.008, L.tileD * 0.5 - 0.08]
    ];
    for (let m = 0; m < mossSpots.length; m++) {
        const rMoss = 0.055 + (m % 2) * 0.018;
        const tuft = makeMesh(
            `step_moss_tuft_${m + 1}`,
            makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.1, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.15, seed: 41 + m * 17 }),
            matMoss
        );
        tuft.position.set(mossSpots[m][0], mossSpots[m][1], mossSpots[m][2]);
        tuft.rotation.y = m * 1.15;
        animGroup.add(tuft);
    }

    // 8. Standard Modular 2m Sockets & Sloped OBB Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_step'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_step'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.riseH, -L.tileD * 0.5 + treadDepth * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    const slopeAngle = Math.atan2(L.riseH - L.plinthH, L.tileD);
    const rampLen = Math.hypot(L.tileD, L.riseH - L.plinthH);
    addCollider({
        name: 'col_step_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.plinthH * 0.5, L.tileD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_step_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.riseH) * 0.5 - 0.08, 0],
        rot: [slopeAngle, 0, 0],
        halfExtents: [L.tileW * 0.5, 0.14, rampLen * 0.5],
        layer: 'architecture'
    });
    if (hasCheekWalls) {
        const cheekMidH = (L.plinthH + L.riseH) * 0.5 + L.cheekExtraH;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            addCollider({
                name: `col_cheek_${tag}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * cheekCenterX, cheekMidH * 0.5, 0],
                halfExtents: [L.cheekW * 0.5, cheekMidH * 0.5, L.tileD * 0.48],
                layer: 'architecture'
            });
        }
    }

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