// Asset: dojo_tatami_mat | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese dojo tatami floor mat ensemble with hinoki timber frame, brocade heri borders, plush zabuton cushions, and corner andon lantern.
export const meta = {
    id: 'dojo_tatami_mat',
    name: 'Dojo Tatami Mat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_seating', 'dojo_training_mat', 'surface_placement'],
    sceneTags: ['tatami', 'dojo', 'japanese', 'mat', 'interior', 'furniture', 'zabuton', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_igusa', options: ['classic_igusa', 'aged_amber', 'indigo_dojo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        matCount: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasZabuton: { type: 'boolean', group: 'structure', default: true },
        hasFloorLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Twin Dojo Tatami', values: { colorway: 'classic_igusa', accentColor: '', matCount: 2, hasZabuton: true, hasFloorLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Practice Mat', values: { colorway: 'classic_igusa', accentColor: '', matCount: 1, hasZabuton: false, hasFloorLantern: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Three-Mat Bay', values: { colorway: 'aged_amber', accentColor: '', matCount: 3, hasZabuton: true, hasFloorLantern: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Candlelight Dojo', values: { colorway: 'indigo_dojo', accentColor: '#FF9E2C', matCount: 2, hasZabuton: true, hasFloorLantern: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Indigo Sparring Mat', values: { colorway: 'indigo_dojo', accentColor: '#00E5FF', matCount: 2, hasZabuton: true, hasFloorLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dojo_shoji_screen', 'japanese_chabudai_table', 'wooden_bokken_rack', 'traditional_andon_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_igusa', 'aged_amber', 'indigo_dojo'], 'classic_igusa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const matCount = clampInt(options.matCount, 1, 3, 2);
    const hasZabuton = options.hasZabuton !== undefined ? Boolean(options.hasZabuton) : true;
    const hasFloorLantern = options.hasFloorLantern !== undefined ? Boolean(options.hasFloorLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, matCount, hasZabuton, hasFloorLantern, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_igusa: {
            igusa: '#9FB06C', heri: '#2B4C3F', wood: '#B48352', darkWood: '#634022',
            zabuton: '#B93E43', cushionTrim: '#D4A24C', brass: '#D4A24C',
            scroll: '#F3E7CC', paper: '#FFF4DC', glow: '#FF9E2C'
        },
        aged_amber: {
            igusa: '#C2A35B', heri: '#5A3224', wood: '#8F5B32', darkWood: '#4B2D18',
            zabuton: '#3A5E4B', cushionTrim: '#D8B162', brass: '#C99642',
            scroll: '#EFE0BE', paper: '#FFF0CE', glow: '#FFB347'
        },
        indigo_dojo: {
            igusa: '#98A878', heri: '#223859', wood: '#7D583A', darkWood: '#3A2A20',
            zabuton: '#2E4C7A', cushionTrim: '#C93B4B', brass: '#C6B07E',
            scroll: '#F5EBD6', paper: '#FFF6E5', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_igusa;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isSingleHoriz = matCount === 1;
    const singleW = isSingleHoriz ? 1.56 * S : 0.78 * S;
    const singleD = isSingleHoriz ? 0.78 * S : 1.56 * S;
    const matGap = 0.008 * S;
    const innerW = isSingleHoriz ? singleW : (singleW * matCount + matGap * (matCount - 1));
    const innerD = singleD;
    const frameThick = 0.056 * S;
    const footH = 0.024 * S;
    const deckH = 0.044 * S;
    const deckTopY = footH + deckH;
    const frameH = 0.072 * S;
    const matThick = 0.048 * S;
    const matTopY = deckTopY - 0.006 * S + matThick;

    const L = strictLayout({
        S, matCount, singleW, singleD, matGap,
        innerW, innerD, frameThick,
        outerW: innerW + frameThick * 2,
        outerD: innerD + frameThick * 2,
        footH, deckH, deckTopY, frameH,
        frameTopY: footH + frameH,
        matThick, matTopY,
        heriW: 0.042 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matIgusa = makeMat('mat_tatami_igusa', 'cloth_accent', {
        color: pal.igusa, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
    });
    const matHeri = makeMat('mat_tatami_heri', 'secondary_trim', {
        color: pal.heri, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_tatami_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03
    });
    const matDarkWood = makeMat('mat_tatami_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.66, metalness: 0.04
    });
    const matZabuton = makeMat('mat_tatami_zabuton', 'cloth_accent', {
        color: pal.zabuton, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCushionTrim = makeMat('mat_tatami_cushion_trim', 'secondary_trim', {
        color: pal.cushionTrim, roughness: 0.68, metalness: 0.08, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_tatami_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matScroll = makeMat('mat_tatami_scroll', 'primary_surface', {
        color: pal.scroll, roughness: 0.74, metalness: 0.01
    });
    const matPaperGlow = makeMat('mat_tatami_paper_glow', 'emissive_core', {
        color: pal.paper, roughness: 0.44, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matWeaveDecal = makeCanvasDecal('mat_tatami_weave_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        for (let y = 4; y < h - 4; y += 6) {
            ctx.fillStyle = (y % 12 === 0) ? 'rgba(65, 72, 36, 0.22)' : 'rgba(235, 240, 190, 0.14)';
            ctx.fillRect(6, y, w - 12, 2);
        }
        ctx.strokeStyle = 'rgba(48, 56, 28, 0.28)';
        ctx.lineWidth = 3;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = 'rgba(248, 242, 210, 0.18)';
        ctx.lineWidth = 2;
        ctx.strokeRect(14, 14, w - 28, h - 28);
    }, { width: 256, height: 512, roughness: 0.88, metalness: 0.0 });

    const matCrestDecal = makeCanvasDecal('mat_tatami_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: '#2B2218', primaryColor: '#D4A24C', accentColor: '#F3E7CC'
        });
        ctx.fillStyle = '#F3E7CC';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DOJO', w * 0.5, h * 0.5, w * 0.72);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_igusa;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tatami_igusa) matByName.mat_tatami_igusa.color.set(p.igusa);
        if (matByName.mat_tatami_heri) matByName.mat_tatami_heri.color.set(p.heri);
        if (matByName.mat_tatami_wood) matByName.mat_tatami_wood.color.set(p.wood);
        if (matByName.mat_tatami_dark_wood) matByName.mat_tatami_dark_wood.color.set(p.darkWood);
        if (matByName.mat_tatami_zabuton) matByName.mat_tatami_zabuton.color.set(p.zabuton);
        if (matByName.mat_tatami_cushion_trim) matByName.mat_tatami_cushion_trim.color.set(p.cushionTrim);
        if (matByName.mat_tatami_brass) matByName.mat_tatami_brass.color.set(p.brass);
        if (matByName.mat_tatami_scroll) matByName.mat_tatami_scroll.color.set(p.scroll);
        if (matByName.mat_tatami_paper_glow) {
            matByName.mat_tatami_paper_glow.color.set(p.paper);
            setDayEmissive(matByName.mat_tatami_paper_glow, g, 0.16);
            setNightEmissive(matByName.mat_tatami_paper_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('tatami_platform_group');
    animGroup.add(baseGroup);

    const subDeck = markNamedPart(makeMesh(
        'tatami_subfloor_deck',
        makeRoundedBox(L.innerW + 0.02 * S, L.deckH, L.innerD + 0.02 * S, 0.010 * S, 2, 2.5),
        matDarkWood
    ));
    subDeck.position.set(0, L.footH + L.deckH * 0.5, 0);
    baseGroup.add(subDeck);

    const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.012 * S, 0.11 * S, 0.008 * S, 2, 2.45, 0.88);
    const footOffX = L.outerW * 0.5 - 0.10 * S;
    const footOffZ = L.outerD * 0.5 - 0.10 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`tatami_foot_${tag}`, footGeo, matDarkWood));
            foot.position.set(sx * footOffX, (L.footH + 0.012 * S) * 0.5, sz * footOffZ);
            baseGroup.add(foot);
        }
    }
    footGeo.dispose();

    const railY = L.footH + L.frameH * 0.5;
    const frontRail = markNamedPart(makeMesh(
        'tatami_frame_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.outerW, L.frameH, L.frameThick, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    frontRail.position.set(0, railY, L.innerD * 0.5 + L.frameThick * 0.5);

    const backRail = markNamedPart(makeMesh(
        'tatami_frame_back',
        bakeConvexEdgeHighlight(makeRoundedBox(L.outerW, L.frameH, L.frameThick, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    backRail.position.set(0, railY, -(L.innerD * 0.5 + L.frameThick * 0.5));

    const leftRail = markNamedPart(makeMesh(
        'tatami_frame_left',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.frameH - 0.004 * S, L.innerD - 0.004 * S, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    leftRail.position.set(L.innerW * 0.5 + L.frameThick * 0.5, railY - 0.002 * S, 0);

    const rightRail = markNamedPart(makeMesh(
        'tatami_frame_right',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.frameH - 0.004 * S, L.innerD - 0.004 * S, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    rightRail.position.set(-(L.innerW * 0.5 + L.frameThick * 0.5), railY - 0.002 * S, 0);
    baseGroup.add(frontRail, backRail, leftRail, rightRail);

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.frameH + 0.008 * S, 0.088 * S, 0.010 * S, 2, 2.5));
    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.outerW * 0.5 - 0.036 * S);
            const bz = sz * (L.outerD * 0.5 - 0.036 * S);
            const bracket = markNamedPart(makeMesh(`tatami_corner_bracket_${tag}`, bracketGeo, matBrass));
            bracket.position.set(bx, railY + 0.002 * S, bz);
            const stud = makeMesh(`tatami_corner_stud_${tag}`, studGeo, matBrass);
            stud.position.set(bx, L.frameTopY + 0.006 * S, bz);
            baseGroup.add(bracket, stud);
        }
    }
    bracketGeo.dispose();
    studGeo.dispose();

    const rearPanel = markNamedPart(makeMesh(
        'tatami_rear_vent_panel',
        makeRecessedPanel(L.innerW * 0.54, L.frameH * 0.66, 0.018 * S, 0.014 * S, 0.010 * S, 0.004 * S, { face: '-z' }),
        matDarkWood
    ));
    rearPanel.position.set(0, railY, -(L.outerD * 0.5 + 0.006 * S));
    baseGroup.add(rearPanel);

    const plaqueFrame = markNamedPart(makeMesh(
        'tatami_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.frameH * 0.64, 0.014 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, frontRail, '+z', 0.004 * S, [0, 0, 0], baseGroup);
    mountSurfaceDecal('tatami_crest_decal', plaqueFrame, matCrestDecal, [0.145 * S, L.frameH * 0.46], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: baseGroup
    });

    const matCenterY = L.deckTopY - 0.006 * S + L.matThick * 0.5;
    for (let i = 0; i < L.matCount; i++) {
        const cx = isSingleHoriz ? 0 : (-L.innerW * 0.5 + L.singleW * 0.5 + i * (L.singleW + L.matGap));
        const coreW = isSingleHoriz ? (L.singleW - 0.016 * S) : (L.singleW - L.heriW * 2 + 0.012 * S);
        const coreD = isSingleHoriz ? (L.singleD - L.heriW * 2 + 0.012 * S) : (L.singleD - 0.016 * S);

        const core = markNamedPart(makeMesh(
            `tatami_mat_core_${i}`,
            makeRoundedBox(coreW, L.matThick, coreD, 0.012 * S, 2, 2.35),
            matIgusa
        ));
        core.position.set(cx, matCenterY, 0);
        baseGroup.add(core);

        mountSurfaceDecal(`tatami_weave_decal_${i}`, core, matWeaveDecal, [coreW * 0.92, coreD * 0.92], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: baseGroup
        });

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'a' : 'b';
            if (isSingleHoriz) {
                const heri = makeMesh(
                    `tatami_heri_${i}_${sideTag}`,
                    makeRoundedBox(L.singleW - 0.008 * S, L.matThick + 0.004 * S, L.heriW, 0.008 * S, 2, 2.4),
                    matHeri
                );
                heri.position.set(cx, matCenterY + 0.002 * S, sgn * (L.singleD * 0.5 - L.heriW * 0.5));
                const endStrip = makeMesh(
                    `tatami_edge_trim_${i}_${sideTag}`,
                    makeRoundedBox(0.014 * S, L.matThick - 0.004 * S, coreD - 0.012 * S, 0.004 * S, 1, 2.5),
                    matDarkWood
                );
                endStrip.position.set(cx + sgn * (L.singleW * 0.5 - 0.009 * S), matCenterY - 0.002 * S, 0);
                baseGroup.add(heri, endStrip);
            } else {
                const heri = makeMesh(
                    `tatami_heri_${i}_${sideTag}`,
                    makeRoundedBox(L.heriW, L.matThick + 0.004 * S, L.singleD - 0.008 * S, 0.008 * S, 2, 2.4),
                    matHeri
                );
                heri.position.set(cx + sgn * (L.singleW * 0.5 - L.heriW * 0.5), matCenterY + 0.002 * S, 0);
                const endStrip = makeMesh(
                    `tatami_edge_trim_${i}_${sideTag}`,
                    makeRoundedBox(coreW - 0.012 * S, L.matThick - 0.004 * S, 0.014 * S, 0.004 * S, 1, 2.5),
                    matDarkWood
                );
                endStrip.position.set(cx, matCenterY - 0.002 * S, sgn * (L.singleD * 0.5 - 0.009 * S));
                baseGroup.add(heri, endStrip);
            }
        }
    }

    if (hasZabuton) {
        const cushionPositions = L.matCount === 1
            ? [[0.14 * S, 0.02 * S, 0.04]]
            : L.matCount === 2
                ? [[0.34 * S, 0.22 * S, -0.06], [-0.36 * S, 0.16 * S, 0.08]]
                : [[0.72 * S, 0.18 * S, -0.05], [0.02 * S, 0.24 * S, 0.03], [-0.70 * S, 0.14 * S, 0.07]];

        const cushionW = 0.48 * S;
        const cushionH = 0.084 * S;
        const buttonGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.002 * S], [0.024 * S, 0.012 * S], [0.014 * S, 0.018 * S], [0, 0.019 * S]], 10);
        const tasselGeo = makeLatheProfile([[0, 0], [0.013 * S, 0.008 * S], [0.016 * S, 0.026 * S], [0.009 * S, 0.044 * S], [0, 0.048 * S]], 8);

        for (let idx = 0; idx < cushionPositions.length; idx++) {
            const [zx, zz, yaw] = cushionPositions[idx];
            const zGrp = makeGroup(`zabuton_group_${idx}`);
            zGrp.position.set(zx, L.matTopY - 0.008 * S, zz);
            zGrp.rotation.y = yaw + (rand() - 0.5) * 0.05;
            animGroup.add(zGrp);

            const pillow = markNamedPart(makeMesh(
                `zabuton_cushion_${idx}`,
                makeRoundedBox(cushionW, cushionH, cushionW, 0.036 * S, 3, 2.15),
                matZabuton
            ));
            pillow.position.set(0, cushionH * 0.5, 0);
            zGrp.add(pillow);

            const tuft = makeMesh(`zabuton_tuft_${idx}`, buttonGeo, matCushionTrim);
            tuft.position.set(0, cushionH - 0.008 * S, 0);
            zGrp.add(tuft);

            let cIdx = 0;
            for (const cx of [-1, 1]) {
                for (const cz of [-1, 1]) {
                    const tas = makeMesh(`zabuton_tassel_${idx}_${cIdx++}`, tasselGeo, matCushionTrim);
                    tas.position.set(cx * (cushionW * 0.47), 0.028 * S, cz * (cushionW * 0.47));
                    tas.rotation.set(cz * 0.92, 0, -cx * 0.92);
                    zGrp.add(tas);
                }
            }
        }
        buttonGeo.dispose();
        tasselGeo.dispose();

        const scrollGrp = makeGroup('dojo_scroll_group');
        scrollGrp.position.set(L.innerW * 0.5 - 0.24 * S, L.matTopY + 0.018 * S, -L.innerD * 0.5 + 0.22 * S);
        scrollGrp.rotation.y = 0.34;
        animGroup.add(scrollGrp);

        const scrollBodyGeo = makeLatheProfile([[0, -0.14 * S], [0.022 * S, -0.14 * S], [0.023 * S, 0.14 * S], [0, 0.14 * S]], 12);
        const scrollBody = markNamedPart(makeMesh('dojo_scroll_body', scrollBodyGeo, matScroll));
        scrollBody.rotation.z = Math.PI * 0.5;
        const scrollCapGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.018 * S, 0.018 * S], [0.014 * S, 0.028 * S], [0, 0.030 * S]], 10);
        const capL = makeMesh('dojo_scroll_cap_l', scrollCapGeo, matBrass);
        capL.position.set(-0.138 * S, 0, 0);
        capL.rotation.z = Math.PI * 0.5;
        const capR = makeMesh('dojo_scroll_cap_r', scrollCapGeo, matBrass);
        capR.position.set(0.138 * S, 0, 0);
        capR.rotation.z = -Math.PI * 0.5;
        const tieGeo = makeLatheProfile([[0.021 * S, -0.014 * S], [0.026 * S, -0.010 * S], [0.026 * S, 0.010 * S], [0.021 * S, 0.014 * S]], 12);
        const tie = makeMesh('dojo_scroll_ribbon', tieGeo, matZabuton);
        tie.rotation.z = Math.PI * 0.5;
        scrollGrp.add(scrollBody, capL, capR, tie);
        scrollBodyGeo.dispose();
        scrollCapGeo.dispose();
        tieGeo.dispose();
    }

    let lanternGrp = null;
    if (hasFloorLantern) {
        lanternGrp = makeGroup('andon_lantern_group');
        lanternGrp.position.set(-(L.innerW * 0.5 - 0.22 * S), L.matTopY - 0.008 * S, -(L.innerD * 0.5 - 0.22 * S));
        lanternGrp.rotation.y = 0.14;
        animGroup.add(lanternGrp);

        const baseW = 0.23 * S;
        const baseH = 0.036 * S;
        const lanternH = 0.38 * S;
        const postOff = baseW * 0.39;

        const lBase = markNamedPart(makeMesh(
            'andon_base',
            bakeConvexEdgeHighlight(makeRoundedBox(baseW, baseH, baseW, 0.008 * S, 2, 2.45)),
            matDarkWood
        ));
        lBase.position.set(0, baseH * 0.5, 0);
        lanternGrp.add(lBase);

        const postGeo = makeRoundedBox(0.022 * S, lanternH, 0.022 * S, 0.004 * S, 1, 2.5);
        let pIdx = 0;
        for (const px of [-1, 1]) {
            for (const pz of [-1, 1]) {
                const post = makeMesh(`andon_post_${pIdx++}`, postGeo, matWood);
                post.position.set(px * postOff, baseH + lanternH * 0.5 - 0.008 * S, pz * postOff);
                lanternGrp.add(post);
            }
        }
        postGeo.dispose();

        const crownY = baseH + lanternH - 0.016 * S;
        const crownSpan = postOff * 2 + 0.036 * S;
        const railGeoX = makeRoundedBox(crownSpan, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.5);
        const railGeoZ = makeRoundedBox(0.022 * S, 0.022 * S, crownSpan - 0.038 * S, 0.004 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'p' : 'n';
            const rx = makeMesh(`andon_crown_x_${tag}`, railGeoX, matDarkWood);
            rx.position.set(0, crownY, sgn * postOff);
            const rz = makeMesh(`andon_crown_z_${tag}`, railGeoZ, matDarkWood);
            rz.position.set(sgn * postOff, crownY, 0);
            const midX = makeMesh(`andon_mid_rail_x_${tag}`, railGeoX, matWood);
            midX.scale.set(0.92, 0.58, 0.58);
            midX.position.set(0, baseH + lanternH * 0.34, sgn * postOff);
            const midZ = makeMesh(`andon_mid_rail_z_${tag}`, railGeoZ, matWood);
            midZ.scale.set(0.58, 0.58, 0.92);
            midZ.position.set(sgn * postOff, baseH + lanternH * 0.34, 0);
            lanternGrp.add(rx, rz, midX, midZ);
        }
        railGeoX.dispose();
        railGeoZ.dispose();

        const paperCore = markNamedPart(makeMesh(
            'andon_paper_core',
            makeRoundedBox(baseW * 0.68, lanternH * 0.78, baseW * 0.68, 0.016 * S, 2, 2.35),
            matPaperGlow,
            false
        ));
        paperCore.position.set(0, baseH + lanternH * 0.46, 0);
        lanternGrp.add(paperCore);

        const candleCupGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.014 * S], [0.022 * S, 0.016 * S], [0, 0.012 * S]], 10);
        const candleCup = makeMesh('andon_candle_cup', candleCupGeo, matBrass);
        candleCup.position.set(0, baseH - 0.002 * S, 0);
        lanternGrp.add(candleCup);
        candleCupGeo.dispose();

        const handlePts = [
            [-postOff, crownY, 0],
            [-postOff * 0.85, crownY + 0.075 * S, 0],
            [0, crownY + 0.102 * S, 0],
            [postOff * 0.85, crownY + 0.075 * S, 0],
            [postOff, crownY, 0]
        ];
        const handleArch = markNamedPart(makeMesh(
            'andon_handle_arch',
            makeTaperedTube(handlePts, 0.009 * S, 12, 8),
            matBrass
        ));
        lanternGrp.add(handleArch);
    }

    const seatY = hasZabuton ? (L.matTopY + 0.076 * S) : L.matTopY;
    addSocket('seat_point', animGroup, [L.matCount > 1 ? 0.34 * S : 0.14 * S, seatY, L.matCount > 1 ? 0.22 * S : 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('tabletop_center', animGroup, [0, L.matTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('front_entry', animGroup, [0, 0, L.outerD * 0.5], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(baseGroup, { name: 'col_tatami_platform', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (lanternGrp) {
        addAutoCollider(lanternGrp, { name: 'col_andon_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}