// Asset: connector_stone_stairs | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m stone staircase connector with flush X-mating stringers, vaulted rear arch,
// configurable balustrades, iron tie-clamps, carved rune plinth decals, and brazier lanterns.

export const meta = {
    id: 'connector_stone_stairs',
    name: 'Connector Stone Stairs',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'elevation_connector', 'tiling_stairs'],
    sceneTags: ['dungeon', 'stairs', 'stone', 'modular', 'connector', 'fantasy', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        riseHeight: { type: 'number', group: 'proportion', default: 1.2, min: 0.8, max: 1.6, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        balustradeStyle: { type: 'select', group: 'structure', default: 'stepped_parapet', options: ['open_curb', 'stepped_parapet', 'pillared_rail'] },
        hasBrazierPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Parapet Stairs',
            values: { colorway: 'crypt_slate', accentColor: '', riseHeight: 1.2, stepCount: 6, balustradeStyle: 'stepped_parapet', hasBrazierPosts: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Steps',
            values: { colorway: 'crypt_slate', accentColor: '', riseHeight: 0.8, stepCount: 4, balustradeStyle: 'open_curb', hasBrazierPosts: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Keep Staircase',
            values: { colorway: 'sandstone_keep', accentColor: '', riseHeight: 1.6, stepCount: 8, balustradeStyle: 'pillared_rail', hasBrazierPosts: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Lit Night',
            values: { colorway: 'obsidian_citadel', accentColor: '#00E5FF', riseHeight: 1.2, stepCount: 6, balustradeStyle: 'pillared_rail', hasBrazierPosts: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Ruin Ascent',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', riseHeight: 1.4, stepCount: 7, balustradeStyle: 'stepped_parapet', hasBrazierPosts: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_stone_landing_2m', 'dungeon_arch_corridor_2m', 'dungeon_stone_balustrade_2m', 'dungeon_pillar_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_citadel'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const riseHeight = clamp(options.riseHeight, 0.8, 1.6, 1.2);
    const stepCount = clampInt(options.stepCount, 4, 8, 6);
    const balustradeStyle = pick(options.balustradeStyle, ['open_curb', 'stepped_parapet', 'pillared_rail'], 'stepped_parapet');
    const hasBrazierPosts = options.hasBrazierPosts !== undefined ? Boolean(options.hasBrazierPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, riseHeight, stepCount, balustradeStyle, hasBrazierPosts, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6D7684', trim: '#4F5764', tread: '#7C8593', iron: '#343B46', brass: '#C99A49', flame: '#FF9E2C' },
        sandstone_keep: { stone: '#C5A97E', trim: '#927855', tread: '#D2BA94', iron: '#3A3E46', brass: '#D4A24C', flame: '#FF9E2C' },
        mossy_ruin: { stone: '#627167', trim: '#46544B', tread: '#718075', iron: '#30363D', brass: '#A98A4D', flame: '#3FB950' },
        obsidian_citadel: { stone: '#3E434E', trim: '#2B303A', tread: '#4C5260', iron: '#262B33', brass: '#B89558', flame: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const wallW = 2.0;
    const totalD = 2.0;
    const stringerW = 0.22;
    const innerW = wallW - stringerW * 2;
    const landingD = 0.44;
    const flightRun = totalD - landingD;
    const riserH = riseHeight / (stepCount + 1);
    const stepD = flightRun / stepCount;
    const railExtraH = balustradeStyle === 'open_curb' ? 0.14 : (balustradeStyle === 'stepped_parapet' ? 0.56 : 0.64);
    const totalH = riseHeight + railExtraH + (hasBrazierPosts ? 0.34 : 0.12);

    const L = strictLayout({
        wallW,
        totalD,
        riseH: riseHeight,
        stepCount,
        riserH,
        stepD,
        landingD,
        flightRun,
        stringerW,
        innerW,
        railExtraH,
        totalH,
        treadT: Math.min(0.064, riserH * 0.42),
        basePlinthH: 0.16,
        newelW: 0.20,
        rBrazier: 0.088,
        rBaluster: 0.036,
        rEmber: 0.056
    });

    const matStone = makeMat('mat_stairs_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_stairs_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matTread = makeMat('mat_stairs_tread', 'stone_mineral', {
        color: pal.tread,
        roughness: 0.86,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_stairs_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_stairs_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_stairs_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_stairs_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(28, 32, 38, 0.78)';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = 'rgba(218, 198, 162, 0.65)';
        ctx.lineWidth = 5;
        ctx.strokeRect(36, 36, w - 72, h - 72);

        ctx.beginPath();
        ctx.moveTo(cx, 54);
        ctx.lineTo(cx + 46, cy + 4);
        ctx.lineTo(cx + 18, cy + 4);
        ctx.lineTo(cx + 18, h - 56);
        ctx.lineTo(cx - 18, h - 56);
        ctx.lineTo(cx - 18, cy + 4);
        ctx.lineTo(cx - 46, cy + 4);
        ctx.closePath();
        ctx.fillStyle = 'rgba(34, 38, 46, 0.72)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.85)';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy + 36, 12, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(212, 162, 76, 0.9)';
        ctx.fill();
    }, { size: 256, roughness: 0.78, metalness: 0.14, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stairs_stone) matByName.mat_stairs_stone.color.set(p.stone);
        if (matByName.mat_stairs_trim) matByName.mat_stairs_trim.color.set(p.trim);
        if (matByName.mat_stairs_tread) matByName.mat_stairs_tread.color.set(p.tread);
        if (matByName.mat_stairs_iron) matByName.mat_stairs_iron.color.set(p.iron);
        if (matByName.mat_stairs_brass) matByName.mat_stairs_brass.color.set(p.brass);
        if (matByName.mat_stairs_flame) {
            matByName.mat_stairs_flame.color.set(f);
            setDayEmissive(matByName.mat_stairs_flame, f, 0.30);
            setNightEmissive(matByName.mat_stairs_flame, f, 1.55);
        }
    });

    // 1. Primary Flush 2m Mating Side Stringers (flatAxes: ['x'] locks x = ±1.000 m with zero V-grooves)
    const stringerCenterX = L.wallW * 0.5 - L.stringerW * 0.5;
    const tierCount = 3;
    const tierD = L.totalD / tierCount;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * stringerCenterX;

        const basePlinth = markNamedPart(makeMesh(
            `stringer_base_${tag}`,
            makeRoundedBox(L.stringerW, L.basePlinthH, L.totalD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matTrim
        ));
        basePlinth.position.set(sx, L.basePlinthH * 0.5, 0);
        animGroup.add(basePlinth);

        for (let t = 0; t < tierCount; t++) {
            const zRear = -L.totalD * 0.5 + t * tierD;
            const zMid = zRear + tierD * 0.5;
            const frac = 1.0 - t / tierCount;
            const tierTopY = Math.max(L.basePlinthH + 0.14, L.riseH * (0.36 + 0.64 * frac));
            const tierH = tierTopY - L.basePlinthH;
            const tierMesh = makeMesh(
                `stringer_tier_${t + 1}_${tag}`,
                makeRoundedBox(L.stringerW, tierH, tierD - 0.002, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
                matStone
            );
            tierMesh.position.set(sx, L.basePlinthH + tierH * 0.5, zMid);
            animGroup.add(tierMesh);
        }

        // Sloped fascia runner inset strictly inside |x| <= 0.992 m so bevels never break the 2.000 m seam
        const fasciaX = sgn * (L.wallW * 0.5 - L.stringerW * 0.5 - 0.004);
        const slopeDx = L.flightRun;
        const slopeDy = L.riseH;
        const slopeLen = Math.hypot(slopeDx, slopeDy);
        const slopeAngle = Math.atan2(slopeDy, slopeDx);

        const curbCap = makeMesh(
            `stringer_curb_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.stringerW - 0.016, 0.088, slopeLen + 0.06, 0.012, 1, 2.6)),
            matTrim
        );
        curbCap.position.set(fasciaX, L.riseH * 0.5 + 0.08, L.landingD * 0.5);
        curbCap.rotation.x = slopeAngle;
        animGroup.add(curbCap);

        const landingCurb = makeMesh(
            `landing_curb_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.stringerW - 0.016, 0.094, L.landingD - 0.012, 0.012, 1, 2.6)),
            matTrim
        );
        landingCurb.position.set(fasciaX, L.riseH + 0.047, -L.totalD * 0.5 + L.landingD * 0.5);
        animGroup.add(landingCurb);
    }

    // 2. Sculpted Stone Steps (Non-Overlapping Risers + Bullnose Treads) & Upper Landing
    const treadW = L.innerW + 0.016;
    const riserW = L.innerW + 0.008;
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW, L.treadT, L.stepD + 0.022, 0.012, 1, 2.5));

    for (let i = 0; i < L.stepCount; i++) {
        const yTop = (i + 1) * L.riserH;
        const zFront = L.totalD * 0.5 - i * L.stepD;
        const zBack = zFront - L.stepD;
        const zMid = (zFront + zBack) * 0.5;
        const riserCoreH = Math.max(0.06, yTop - L.treadT);

        const riser = makeMesh(
            `step_riser_${i + 1}`,
            makeRoundedBox(riserW, riserCoreH, L.stepD - 0.006, 0.008, 1, 2.6),
            matStone
        );
        riser.position.set(0, riserCoreH * 0.5, zMid);
        animGroup.add(riser);

        const tread = makeMesh(`step_tread_${i + 1}`, treadGeo, matTread);
        tread.position.set(0, yTop - L.treadT * 0.5, zMid + 0.007);
        tread.rotation.z = (rand() - 0.5) * 0.006;
        animGroup.add(tread);

        if (i % 2 === 0) {
            const stud = makeMesh(
                `step_wear_bar_${i + 1}`,
                makeRoundedBox(L.innerW * 0.54, 0.014, 0.028, 0.004, 1, 2.6),
                matBrass
            );
            stud.position.set(0, yTop + 0.002, zFront - 0.032);
            animGroup.add(stud);
        }
    }
    treadGeo.dispose();

    const landingCoreH = L.riseH - L.treadT;
    const landingCore = markNamedPart(makeMesh(
        'upper_landing_core',
        makeRoundedBox(L.innerW + 0.008, landingCoreH, L.landingD - 0.012, 0.008, 1, 2.6),
        matStone
    ));
    landingCore.position.set(0, landingCoreH * 0.5, -L.totalD * 0.5 + L.landingD * 0.5);
    animGroup.add(landingCore);

    const landingSlab = markNamedPart(makeMesh(
        'upper_landing_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016, L.treadT, L.landingD + 0.014, 0.012, 1, 2.5)),
        matTread
    ));
    landingSlab.position.set(0, L.riseH - L.treadT * 0.5, -L.totalD * 0.5 + L.landingD * 0.5 + 0.007);
    animGroup.add(landingSlab);

    const thresholdBar = markNamedPart(makeMesh(
        'upper_threshold_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.06, 0.018, 0.056, 0.005, 1, 2.6)),
        matBrass
    ));
    thresholdBar.position.set(0, L.riseH + 0.004, -L.totalD * 0.5 + 0.048);
    animGroup.add(thresholdBar);

    // 3. Back-3/4 Architectural Detail: Vaulted Under-Stair Recessed Arch & Buttress Pilasters
    const rearArchW = L.innerW - 0.14;
    const rearArchH = Math.max(0.56, L.riseH - 0.14);
    const rearArch = markNamedPart(makeMesh(
        'rear_vault_alcove',
        makeRecessedPanel(rearArchW, rearArchH, 0.16, 0.09, 0.11, 0.010, { face: '-z' }),
        matTrim
    ));
    rearArch.position.set(0, rearArchH * 0.5 + 0.02, -L.totalD * 0.5 + 0.072);
    animGroup.add(rearArch);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.10, 0.11], [0.10, 0.11], [0.065, -0.11], [-0.065, -0.11]],
        0.09,
        0.010,
        { axis: 'z', cornerRadius: 0.010 }
    ));
    const rearKeystone = markNamedPart(makeMesh('rear_arch_keystone', keystoneGeo, matTrim));
    rearKeystone.position.set(0, rearArchH + 0.03, -L.totalD * 0.5 + 0.036);
    animGroup.add(rearKeystone);
    keystoneGeo.dispose();

    const rearButtressGeo = makeRoundedBox(0.14, L.riseH - 0.06, 0.12, 0.012, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = makeMesh(`rear_buttress_${tag}`, rearButtressGeo, matTrim);
        buttress.position.set(sgn * (L.innerW * 0.5 - 0.06), (L.riseH - 0.06) * 0.5, -L.totalD * 0.5 + 0.056);
        animGroup.add(buttress);
    }
    rearButtressGeo.dispose();

    // 4. Balustrade Variations & Corner Newel Posts (Inset strictly within |x| <= 0.992 m)
    const frontNewelZ = L.totalD * 0.5 - 0.12;
    const rearNewelZ = -L.totalD * 0.5 + 0.12;
    const frontNewelH = balustradeStyle === 'open_curb' ? 0.36 : (L.railExtraH + 0.16);
    const rearNewelH = L.riseH + (balustradeStyle === 'open_curb' ? 0.30 : (L.railExtraH + 0.12));
    const newelXAbs = L.wallW * 0.5 - L.newelW * 0.5 - 0.012;

    const frontNewels = [];
    const rearNewels = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nx = sgn * newelXAbs;

        const frontNewel = markNamedPart(makeMesh(
            `newel_post_front_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, frontNewelH, L.newelW, 0.014, 1, 2.6)),
            matTrim
        ));
        frontNewel.position.set(nx, frontNewelH * 0.5, frontNewelZ);
        animGroup.add(frontNewel);
        frontNewels.push({ tag, sgn, mesh: frontNewel, x: nx, topY: frontNewelH, z: frontNewelZ });

        const frontCap = makeMesh(
            `newel_cap_front_${tag}`,
            makeRoundedBox(L.newelW + 0.016, 0.048, L.newelW + 0.016, 0.010, 1, 2.6),
            matStone
        );
        frontCap.position.set(nx, frontNewelH + 0.020, frontNewelZ);
        animGroup.add(frontCap);

        mountSurfaceDecal(`newel_crest_decal_${tag}`, frontNewel, matRuneDecal, [0.13, 0.13], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const rearNewel = markNamedPart(makeMesh(
            `newel_post_rear_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, rearNewelH, L.newelW, 0.014, 1, 2.6)),
            matTrim
        ));
        rearNewel.position.set(nx, rearNewelH * 0.5, rearNewelZ);
        animGroup.add(rearNewel);
        rearNewels.push({ tag, sgn, mesh: rearNewel, x: nx, topY: rearNewelH, z: rearNewelZ });

        const rearCap = makeMesh(
            `newel_cap_rear_${tag}`,
            makeRoundedBox(L.newelW + 0.016, 0.048, L.newelW + 0.016, 0.010, 1, 2.6),
            matStone
        );
        rearCap.position.set(nx, rearNewelH + 0.020, rearNewelZ);
        animGroup.add(rearCap);

        if (balustradeStyle === 'stepped_parapet') {
            const pSteps = 3;
            const spanZ = frontNewelZ - rearNewelZ - L.newelW;
            const segD = spanZ / pSteps;
            for (let p = 0; p < pSteps; p++) {
                const zCenter = frontNewelZ - L.newelW * 0.5 - (p + 0.5) * segD;
                const progress = (p + 0.65) / pSteps;
                const wallTopY = L.riseH * progress + L.railExtraH * 0.88;
                const wallBotY = Math.max(L.basePlinthH, L.riseH * (progress - 0.35));
                const segH = Math.max(0.28, wallTopY - wallBotY);

                const parapetSeg = makeMesh(
                    `parapet_wall_${p + 1}_${tag}`,
                    makeRoundedBox(L.stringerW - 0.044, segH, segD - 0.008, 0.012, 1, 2.6),
                    matStone
                );
                parapetSeg.position.set(nx, wallBotY + segH * 0.5, zCenter);
                animGroup.add(parapetSeg);

                const parapetCoping = makeMesh(
                    `parapet_coping_${p + 1}_${tag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(L.stringerW - 0.022, 0.056, segD + 0.012, 0.010, 1, 2.6)),
                    matTrim
                );
                parapetCoping.position.set(nx, wallTopY + 0.024, zCenter);
                animGroup.add(parapetCoping);
            }
        } else if (balustradeStyle === 'pillared_rail') {
            const balusterProfile = [
                [0.0, 0.0], [L.rBaluster * 1.25, 0.0], [L.rBaluster * 1.25, 0.05],
                [L.rBaluster * 0.85, 0.10], [L.rBaluster * 1.10, 0.24],
                [L.rBaluster * 0.78, 0.38], [L.rBaluster * 1.18, 0.44],
                [L.rBaluster * 1.18, 0.48], [0.0, 0.48]
            ];
            const balusterGeo = makeLatheProfile(balusterProfile, 10);
            const balusterCount = 4;
            const spanZ = frontNewelZ - rearNewelZ - L.newelW - 0.08;
            for (let b = 0; b < balusterCount; b++) {
                const frac = (b + 0.5) / balusterCount;
                const bz = frontNewelZ - L.newelW * 0.5 - 0.04 - frac * spanZ;
                const baseY = L.riseH * frac + 0.06;
                const balMesh = makeMesh(`baluster_${b + 1}_${tag}`, balusterGeo, matStone);
                balMesh.position.set(nx, baseY, bz);
                animGroup.add(balMesh);
            }
            balusterGeo.dispose();

            const pStart = [nx, frontNewelH - 0.08, frontNewelZ - 0.04];
            const pEnd = [nx, rearNewelH - 0.08, rearNewelZ + 0.04];
            makeStrutBetween(`handrail_main_${tag}`, pStart, pEnd, [0.046, 0.046], matTrim, {
                embed: 0.03,
                radialSeg: 8,
                parent: animGroup
            });

            const pLowerStart = [nx, frontNewelH - 0.24, frontNewelZ - 0.04];
            const pLowerEnd = [nx, rearNewelH - 0.24, rearNewelZ + 0.04];
            makeStrutBetween(`handrail_sub_${tag}`, pLowerStart, pLowerEnd, [0.020, 0.020], matIron, {
                embed: 0.025,
                radialSeg: 6,
                parent: animGroup
            });
        }
    }

    // 5. Tertiary Hardware: Forged Iron Tie-Clamps, Ashlar Relief Blocks & Brazier Lanterns
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.056, 0.18, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [ci, cz, cy] of [[1, 0.42, L.riseH * 0.28 + 0.14], [2, -0.34, L.riseH * 0.68 + 0.12]]) {
            const tieClamp = makeMesh(`iron_tie_clamp_${ci}_${tag}`, clampGeo, matIron);
            tieClamp.position.set(sgn * (L.innerW * 0.5 - 0.006), cy, cz);
            animGroup.add(tieClamp);
        }
    }
    clampGeo.dispose();

    const ashlarOffsets = [
        [-L.innerW * 0.5 + 0.004, L.riseH * 0.42, 0.12],
        [L.innerW * 0.5 - 0.004, L.riseH * 0.55, -0.18],
        [-0.44, L.riseH * 0.44, -L.totalD * 0.5 + 0.012],
        [0.46, L.riseH * 0.34, -L.totalD * 0.5 + 0.012]
    ];
    const ashlarGeo = makeRoundedBox(0.024, 0.11, 0.20, 0.006, 1, 2.5);
    for (let a = 0; a < ashlarOffsets.length; a++) {
        const block = makeMesh(`ashlar_relief_${a + 1}`, ashlarGeo, matTrim);
        block.position.set(ashlarOffsets[a][0], ashlarOffsets[a][1], ashlarOffsets[a][2]);
        if (a >= 2) block.rotation.y = Math.PI * 0.5;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    if (hasBrazierPosts) {
        const bowlProfile = [
            [0.0, 0.0], [L.rBrazier * 0.48, 0.0], [L.rBrazier * 0.36, 0.05],
            [L.rBrazier * 0.96, 0.11], [L.rBrazier * 1.05, 0.15],
            [L.rBrazier * 0.86, 0.15], [L.rBrazier * 0.62, 0.09], [0.0, 0.09]
        ];
        const bowlGeo = makeLatheProfile(bowlProfile, 12);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEmber, 0));
        const cageRingGeo = new THREE.TorusGeometry(L.rBrazier * 0.94, 0.010, 6, 12);

        const brazierTargets = balustradeStyle === 'open_curb' ? frontNewels : [...frontNewels, ...rearNewels];
        for (let bi = 0; bi < brazierTargets.length; bi++) {
            const target = brazierTargets[bi];
            const suffix = `${bi < 2 ? 'front' : 'rear'}_${target.tag}`;
            const baseY = target.topY + 0.036;

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${suffix}`, bowlGeo, matIron));
            bowl.position.set(target.x, baseY, target.z);
            animGroup.add(bowl);

            const ring = makeMesh(`brazier_ring_${suffix}`, cageRingGeo, matBrass);
            ring.position.set(target.x, baseY + 0.145, target.z);
            ring.rotation.x = Math.PI * 0.5;
            animGroup.add(ring);

            const ember = makeMesh(`brazier_ember_${suffix}`, emberGeo, matFlame, false);
            ember.position.set(target.x, baseY + 0.155, target.z);
            ember.rotation.y = bi * 0.65;
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        cageRingGeo.dispose();
    }

    // 6. Modular 2m Sockets & Analytical OBB + Box Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('entry_port', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('exit_port', animGroup, [0, L.riseH, -1.0], [0, Math.PI, 0], { accepts: ['prop_small'] });

    const rampSlopeRad = Math.atan2(L.riseH, L.flightRun);
    const rampLen = Math.hypot(L.flightRun, L.riseH);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.riseH * 0.5 - 0.12, L.landingD * 0.5],
        rot: [rampSlopeRad, 0, 0],
        halfExtents: [L.innerW * 0.5, 0.14, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_upper_landing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.riseH * 0.5, -L.totalD * 0.5 + L.landingD * 0.5],
        halfExtents: [L.innerW * 0.5, L.riseH * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideColH = L.riseH * 0.65 + L.railExtraH * 0.5;
        addCollider({
            name: `col_stringer_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * stringerCenterX, sideColH * 0.5, 0],
            halfExtents: [L.stringerW * 0.5, sideColH * 0.5, L.totalD * 0.5],
            layer: 'architecture'
        });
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