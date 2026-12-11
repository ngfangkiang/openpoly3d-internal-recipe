// Asset: modular_stone_ramp | Pack: dungeon_module | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'modular_stone_ramp',
    name: 'Modular Stone Ramp',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_ramp', 'tiling_ramp'],
    sceneTags: ['dungeon', 'ramp', 'stone', 'modular', 'stairs', 'fantasy', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.2 },
        treadCount: { type: 'integer', group: 'proportion', default: 7, min: 5, max: 9, step: 1 },
        curbStyle: { type: 'select', group: 'structure', default: 'low_kerb', options: ['low_kerb', 'parapet_wall', 'open_flush'] },
        hasBrazierPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Stone Ramp', values: { colorway: 'crypt_slate', accentColor: '', rampHeight: 1.0, treadCount: 7, curbStyle: 'low_kerb', hasBrazierPosts: true, nightMode: false } },
        compact_min: { label: 'Low Flush Ramp', values: { colorway: 'crypt_slate', accentColor: '', rampHeight: 0.6, treadCount: 5, curbStyle: 'open_flush', hasBrazierPosts: false, nightMode: false } },
        grand_max: { label: 'Grand Fortress Ramp', values: { colorway: 'sandstone_keep', accentColor: '', rampHeight: 1.4, treadCount: 9, curbStyle: 'parapet_wall', hasBrazierPosts: true, nightMode: false } },
        night_or_state: { label: 'Lit Parapet Night', values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', rampHeight: 1.0, treadCount: 7, curbStyle: 'parapet_wall', hasBrazierPosts: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Ruin Ramp', values: { colorway: 'mossy_ruin', accentColor: '#3FB950', rampHeight: 1.2, treadCount: 6, curbStyle: 'low_kerb', hasBrazierPosts: false, nightMode: false } }
    },
    relatedAssets: ['modular_stone_floor_tile', 'modular_dungeon_pillar', 'modular_stone_staircase', 'modular_dungeon_balustrade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 0.6, 1.4, 1.0);
    const treadCount = clampInt(options.treadCount, 5, 9, 7);
    const curbStyle = pick(options.curbStyle, ['low_kerb', 'parapet_wall', 'open_flush'], 'low_kerb');
    const hasBrazierPosts = options.hasBrazierPosts !== undefined ? Boolean(options.hasBrazierPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampHeight, treadCount, curbStyle, hasBrazierPosts, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6E7785', trim: '#4F5764', accentStone: '#808A98', iron: '#343B45', brass: '#C89844', ember: '#FF9E2C' },
        sandstone_keep: { stone: '#C4A77D', trim: '#927956', accentStone: '#D4BA94', iron: '#3A3E46', brass: '#D4A24C', ember: '#FF9E2C' },
        mossy_ruin: { stone: '#627167', trim: '#46544B', accentStone: '#738577', iron: '#2F363D', brass: '#B68E45', ember: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const emberHex = resolveHex(accentColor, pal.ember);

    const zStart = 0.86;
    const zEnd = -0.76;
    const entryLipH = 0.04;
    const slopeRun = zStart - zEnd;
    const slopeRise = rampHeight - entryLipH;
    const slopeLen = Math.hypot(slopeRun, slopeRise);
    const slopeAngle = Math.atan2(slopeRise, slopeRun);
    const maxH = rampHeight + (curbStyle === 'parapet_wall' ? 0.56 : 0.24) + (hasBrazierPosts ? 0.42 : 0.0);

    const L = strictLayout({
        rampW: 2.0,
        rampD: 2.0,
        rampH: rampHeight,
        coreBackZ: -0.92,
        zStart,
        zEnd,
        entryLipH,
        slopeRun,
        slopeRise,
        slopeLen,
        slopeAngle,
        curbW: 0.18,
        curbX: 0.88,
        kerbH: 0.14,
        parapetH: 0.48,
        maxH
    });

    const evalRampY = (z) => {
        if (z <= L.zEnd) return L.rampH;
        if (z >= L.zStart) {
            const u = clamp((1.0 - z) / (1.0 - L.zStart), 0, 1, 0);
            return L.entryLipH * u;
        }
        const t = (L.zStart - z) / L.slopeRun;
        return L.entryLipH + t * L.slopeRise;
    };

    const sm = roleProfile.smoothness || 2.4;
    const matStone = makeMat('mat_ramp_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.55,
        weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.maxH]
    });
    const matTrim = makeMat('mat_ramp_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.5,
        weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.maxH]
    });
    const matAccentStone = makeMat('mat_ramp_accent_stone', 'secondary_trim', {
        color: pal.accentStone, roughness: 0.82, metalness: 0.03,
        microTexture: true, microKind: 'stone', normalScale: 0.45,
        aoYRange: [0, L.maxH]
    });
    const matIron = makeMat('mat_ramp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', normalScale: 0.35
    });
    const matBrass = makeMat('mat_ramp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_ramp_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matLandingDecal = makeCanvasDecal('mat_ramp_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(34, 38, 46, 0.55)';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.52)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.62);
        ctx.lineTo(w * 0.50, h * 0.28);
        ctx.lineTo(w * 0.78, h * 0.62);
        ctx.moveTo(w * 0.30, h * 0.78);
        ctx.lineTo(w * 0.50, h * 0.50);
        ctx.lineTo(w * 0.70, h * 0.78);
        ctx.stroke();
        ctx.fillStyle = 'rgba(212, 162, 76, 0.45)';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.18, 9, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.76, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ramp_stone) matByName.mat_ramp_stone.color.set(p.stone);
        if (matByName.mat_ramp_trim) matByName.mat_ramp_trim.color.set(p.trim);
        if (matByName.mat_ramp_accent_stone) matByName.mat_ramp_accent_stone.color.set(p.accentStone);
        if (matByName.mat_ramp_iron) matByName.mat_ramp_iron.color.set(p.iron);
        if (matByName.mat_ramp_brass) matByName.mat_ramp_brass.color.set(p.brass);
        if (matByName.mat_ramp_ember) {
            matByName.mat_ramp_ember.color.set(eHex);
            setDayEmissive(matByName.mat_ramp_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_ramp_ember, eHex, 1.55);
        }
    });

    const wedgePts = [
        [L.coreBackZ, 0],
        [1.0, 0],
        [1.0, 0.015],
        [L.zStart, L.entryLipH],
        [L.zEnd, L.rampH - 0.03],
        [L.coreBackZ, L.rampH - 0.03]
    ];
    const wedgeGeo = makeBeveledExtrude(wedgePts, L.rampW, 0, { axis: 'x', bevelDepth: 0, creaseDeg: 35 });
    const coreWedge = markNamedPart(makeMesh('ramp_core_wedge', wedgeGeo, matStone));
    animGroup.add(coreWedge);
    wedgeGeo.dispose();

    const landingD = 1.0 + L.zEnd;
    const landingGeo = makeRoundedBox(L.rampW, 0.06, landingD, 0.012, { segments: 2, smoothness: sm, flatAxes: ['x'] });
    const landingSlab = markNamedPart(makeMesh('ramp_top_landing', landingGeo, matTrim));
    landingSlab.position.set(0, L.rampH - 0.03, -1.0 + landingD * 0.5);
    animGroup.add(landingSlab);
    landingGeo.dispose();

    mountSurfaceDecal('ramp_landing_seal', landingSlab, matLandingDecal, [0.56, 0.18], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, 0]
    });

    const entrySillGeo = makeRoundedBox(L.rampW - 0.008, 0.044, 0.16, 0.010, { segments: 2, smoothness: sm, flatAxes: ['x'] });
    const entrySill = markNamedPart(makeMesh('ramp_entry_sill', entrySillGeo, matTrim));
    entrySill.position.set(0, 0.022, 0.92);
    animGroup.add(entrySill);
    entrySillGeo.dispose();

    const treadSpanW = curbStyle === 'open_flush' ? 1.84 : 1.50;
    const treadD = Math.min(0.14, (L.slopeLen / treadCount) * 0.58);
    const treadH = 0.048;
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadSpanW, treadH, treadD, 0.012, 2, sm));
    for (let i = 0; i < treadCount; i++) {
        const u = (i + 0.5) / treadCount;
        const tz = L.zStart - u * L.slopeRun;
        const ty = evalRampY(tz);
        const treadMat = i % 2 === 0 ? matAccentStone : matTrim;
        const tread = markNamedPart(makeMesh(`ramp_tread_${i + 1}`, treadGeo, treadMat));
        tread.position.set((rand() - 0.5) * 0.012, ty + treadH * 0.24, tz);
        tread.rotation.set(L.slopeAngle + (rand() - 0.5) * 0.022, (rand() - 0.5) * 0.014, (rand() - 0.5) * 0.016);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const spineW = 0.24;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(spineW, 0.032, L.slopeLen - 0.06, 0.006, 1, 2.5));
    const spineMesh = markNamedPart(makeMesh('ramp_center_channel', spineGeo, matIron));
    const midZ = (L.zStart + L.zEnd) * 0.5;
    const midY = evalRampY(midZ);
    spineMesh.position.set(0, midY + 0.014, midZ);
    spineMesh.rotation.set(L.slopeAngle, 0, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(spineW + 0.05, 0.024, 0.036, 0.006, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.016, lodSeg(8, 6));
    for (let i = 0; i < 4; i++) {
        const u = (i + 0.5) / 4;
        const cz = L.zStart - 0.14 - u * (L.slopeRun - 0.28);
        const cy = evalRampY(cz);
        const cleat = makeMesh(`ramp_iron_cleat_${i + 1}`, cleatGeo, matBrass);
        cleat.position.set(0, cy + 0.028, cz);
        cleat.rotation.set(L.slopeAngle, 0, 0);
        animGroup.add(cleat);

        for (const sgn of [-1, 1]) {
            const riv = makeMesh(`ramp_cleat_rivet_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
            riv.position.set(sgn * (spineW * 0.44), cy + 0.036, cz);
            riv.rotation.set(L.slopeAngle, 0, 0);
            animGroup.add(riv);
        }
    }
    cleatGeo.dispose();
    rivetGeo.dispose();

    const rearPierW = 0.42;
    const rearDepth = 0.10;
    const rearPierGeo = makeRoundedBox(rearPierW, L.rampH - 0.04, rearDepth, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`rear_buttress_${tag}`, rearPierGeo, matTrim));
        pier.position.set(sgn * (1.0 - rearPierW * 0.5), (L.rampH - 0.04) * 0.5, -1.0 + rearDepth * 0.5);
        animGroup.add(pier);
    }
    rearPierGeo.dispose();

    const alcoveW = L.rampW - rearPierW * 2 - 0.02;
    const alcoveH = Math.max(0.36, L.rampH - 0.14);
    const rearAlcove = markNamedPart(makeMesh('rear_vault_alcove', makeRecessedPanel(alcoveW, alcoveH, 0.10, 0.07, 0.06, 0.008, { face: '-z' }), matTrim));
    rearAlcove.position.set(0, alcoveH * 0.5 + 0.02, -0.95);
    animGroup.add(rearAlcove);

    const rearBarGeo = new THREE.CylinderGeometry(0.014, 0.014, alcoveH - 0.10, lodSeg(8, 6));
    for (let i = -2; i <= 2; i++) {
        const bar = makeMesh(`rear_grate_bar_${i + 3}`, rearBarGeo, matIron);
        bar.position.set(i * 0.16, alcoveH * 0.5 + 0.02, -0.955);
        animGroup.add(bar);
    }
    rearBarGeo.dispose();

    const rearKeystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.09, 0.08], [0.09, 0.08], [0.06, -0.08], [-0.06, -0.08]], 0.05, 0.008, { axis: 'z', cornerRadius: 0.008 }));
    const rearKeystone = markNamedPart(makeMesh('rear_arch_keystone', rearKeystoneGeo, matAccentStone));
    rearKeystone.position.set(0, alcoveH + 0.03, -0.975);
    animGroup.add(rearKeystone);
    rearKeystoneGeo.dispose();

    const ashlarGeo = makeRoundedBox(0.18, 0.10, 0.020, 0.006, 1, 2.4);
    const rearAshlars = [
        [-0.78, L.rampH * 0.34, -0.996],
        [0.76, L.rampH * 0.62, -0.996],
        [-0.74, L.rampH * 0.72, -0.996],
        [0.80, L.rampH * 0.28, -0.996]
    ];
    for (let i = 0; i < rearAshlars.length; i++) {
        const a = makeMesh(`rear_ashlar_${i + 1}`, ashlarGeo, matAccentStone);
        a.position.set(rearAshlars[i][0], rearAshlars[i][1], rearAshlars[i][2]);
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    if (curbStyle === 'low_kerb') {
        const kerbPts = [
            [-0.96, L.rampH - 0.04],
            [0.92, 0.01],
            [0.92, L.entryLipH + L.kerbH],
            [L.zEnd, L.rampH + L.kerbH],
            [-0.96, L.rampH + L.kerbH]
        ];
        const kerbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kerbPts, L.curbW, 0.010, { axis: 'x', bevelDepth: 0.008, cornerRadius: 0.010 }));
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.03, 0.045, 0.065, 0.006, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const kerb = markNamedPart(makeMesh(`ramp_kerb_${tag}`, kerbGeo, matTrim));
            kerb.position.set(sgn * L.curbX, 0, 0);
            animGroup.add(kerb);

            for (let c = 0; c < 3; c++) {
                const cz = 0.56 - c * 0.56;
                const cy = evalRampY(cz) + L.kerbH;
                const cl = makeMesh(`kerb_clamp_${tag}_${c + 1}`, clampGeo, matIron);
                cl.position.set(sgn * L.curbX, cy, cz);
                cl.rotation.set(L.slopeAngle, 0, 0);
                animGroup.add(cl);
            }
        }
        kerbGeo.dispose();
        clampGeo.dispose();
    } else if (curbStyle === 'parapet_wall') {
        const wallPts = [
            [-0.95, L.rampH - 0.04],
            [0.90, 0.01],
            [0.90, L.entryLipH + L.parapetH],
            [L.zEnd, L.rampH + L.parapetH],
            [-0.95, L.rampH + L.parapetH]
        ];
        const parapetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wallPts, L.curbW, 0.010, { axis: 'x', bevelDepth: 0.008, cornerRadius: 0.012 }));
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW + 0.036, 0.056, L.slopeLen + 0.08, 0.010, 2, sm));
        const newelTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.56, 0.22, 0.014, 2, sm));
        const newelBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.52, 0.22, 0.014, 2, sm));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.055, 0.24, 0.012, 2, sm));
        const rRing = 0.042;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.010, 6, lodSeg(12, 8));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wall = markNamedPart(makeMesh(`ramp_parapet_${tag}`, parapetGeo, matTrim));
            wall.position.set(sgn * L.curbX, 0, 0);
            animGroup.add(wall);

            const coping = markNamedPart(makeMesh(`parapet_coping_${tag}`, copingGeo, matAccentStone));
            coping.position.set(sgn * L.curbX, midY + L.parapetH + 0.02, midZ);
            coping.rotation.set(L.slopeAngle, 0, 0);
            animGroup.add(coping);

            const topNewel = markNamedPart(makeMesh(`parapet_newel_top_${tag}`, newelTopGeo, matTrim));
            topNewel.position.set(sgn * 0.86, L.rampH + 0.26, -0.84);
            animGroup.add(topNewel);

            const topCap = makeMesh(`parapet_cap_top_${tag}`, capGeo, matAccentStone);
            topCap.position.set(sgn * 0.86, L.rampH + 0.555, -0.84);
            animGroup.add(topCap);

            const botNewel = markNamedPart(makeMesh(`parapet_newel_bot_${tag}`, newelBotGeo, matTrim));
            botNewel.position.set(sgn * 0.86, 0.24, 0.84);
            animGroup.add(botNewel);

            const botCap = makeMesh(`parapet_cap_bot_${tag}`, capGeo, matAccentStone);
            botCap.position.set(sgn * 0.86, 0.515, 0.84);
            animGroup.add(botCap);

            makeStrutBetween(`parapet_handrail_${tag}`, [sgn * 0.76, 0.44, 0.78], [sgn * 0.76, L.rampH + 0.46, -0.78], 0.018, matIron, {
                embed: 0.03, radialSeg: lodSeg(8, 6), parent: animGroup
            });

            const tieRing = makeMesh(`parapet_ring_${tag}`, ringGeo, matBrass);
            tieRing.position.set(sgn * 0.74, midY + 0.24, midZ);
            tieRing.rotation.y = Math.PI * 0.5;
            animGroup.add(tieRing);
        }
        parapetGeo.dispose();
        copingGeo.dispose();
        newelTopGeo.dispose();
        newelBotGeo.dispose();
        capGeo.dispose();
        ringGeo.dispose();
    } else {
        const edgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.028, 0.14, 0.006, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let k = 0; k < 3; k++) {
                const ez = 0.68 - k * 0.68;
                const ey = evalRampY(ez);
                const plate = makeMesh(`flush_anchor_${tag}_${k + 1}`, edgePlateGeo, matIron);
                plate.position.set(sgn * 0.91, ey + 0.008, ez);
                plate.rotation.set(L.slopeAngle, 0, 0);
                animGroup.add(plate);
            }
        }
        edgePlateGeo.dispose();
    }

    if (hasBrazierPosts) {
        const postBaseY = curbStyle === 'parapet_wall' ? L.rampH + 0.57 : L.rampH;
        const pedH = curbStyle === 'parapet_wall' ? 0.10 : 0.26;
        const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, pedH, 0.19, 0.012, 2, sm));
        const rBrazier = 0.105;
        const bowlGeo = makeLatheProfile([
            [0, 0.0], [0.045, 0.0], [0.055, 0.04], [rBrazier, 0.13], [rBrazier * 0.88, 0.145], [0, 0.11]
        ], lodSeg(14, 10));
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 0));
        const rBollard = 0.068;
        const bollardGeo = makeLatheProfile([
            [0, 0], [rBollard * 1.15, 0], [rBollard * 1.05, 0.05], [rBollard * 0.84, 0.22], [rBollard * 0.95, 0.27], [0, 0.30]
        ], lodSeg(12, 8));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.86;
            const bz = -0.84;

            const ped = markNamedPart(makeMesh(`brazier_pedestal_${tag}`, pedGeo, matTrim));
            ped.position.set(bx, postBaseY + pedH * 0.5 - 0.01, bz);
            animGroup.add(ped);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, postBaseY + pedH - 0.015, bz);
            animGroup.add(bowl);

            const ember = markNamedPart(makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false));
            ember.position.set(bx, postBaseY + pedH + 0.14, bz);
            ember.rotation.set(0.3, sgn * 0.4, 0.2);
            animGroup.add(ember);

            if (curbStyle !== 'parapet_wall') {
                const bollard = markNamedPart(makeMesh(`entry_bollard_${tag}`, bollardGeo, matIron));
                bollard.position.set(sgn * 0.86, 0.02, 0.86);
                animGroup.add(bollard);
            }
        }
        pedGeo.dispose();
        bowlGeo.dispose();
        emberGeo.dispose();
        bollardGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_ramp'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_ramp'] });
    addSocket('entry_port', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_floor'] });
    addSocket('exit_port', animGroup, [0, L.rampH, -1.0], [0, Math.PI, 0], { accepts: ['modular_floor'] });

    addCollider({
        name: 'col_ramp_slope',
        type: 'box',
        parentNode: animGroup,
        center: [0, midY - 0.08, midZ],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [1.0, 0.10, L.slopeLen * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ramp_landing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.rampH * 0.5, -0.88],
        halfExtents: [1.0, L.rampH * 0.5, 0.12],
        layer: 'architecture'
    });
    if (curbStyle === 'parapet_wall') {
        for (const sgn of [-1, 1]) {
            addCollider({
                name: `col_parapet_${sgn > 0 ? 'l' : 'r'}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * L.curbX, midY + L.parapetH * 0.5, midZ],
                rot: [L.slopeAngle, 0, 0],
                halfExtents: [0.10, L.parapetH * 0.5, L.slopeLen * 0.55],
                layer: 'architecture'
            });
        }
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}