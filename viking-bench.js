// Asset: viking_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Style: vinyl_chibi Nordic timber & forged iron

export const meta = {
    id: 'viking_bench',
    name: 'Viking Longhouse Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'surface_placement', 'nordic_decor'],
    sceneTags: ['viking', 'nordic', 'bench', 'longhouse', 'furniture', 'seating', 'wood', 'iron', 'vinyl_chibi'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'smoked_oak', options: ['smoked_oak', 'pine_frost', 'jarl_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 1.95, step: 0.10 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasFurThrow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Smoked Oak Hall Bench', values: { colorway: 'smoked_oak', accentColor: '', widthSpan: 1.55, hasBackrest: true, hasFurThrow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hearth Bench', values: { colorway: 'pine_frost', accentColor: '', widthSpan: 1.15, hasBackrest: false, hasFurThrow: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Jarl Feast Bench', values: { colorway: 'jarl_crimson', accentColor: '', widthSpan: 1.95, hasBackrest: true, hasFurThrow: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Rune-Lit Longhouse', values: { colorway: 'smoked_oak', accentColor: '#00E5FF', widthSpan: 1.65, hasBackrest: true, hasFurThrow: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Pine Trestle', values: { colorway: 'pine_frost', accentColor: '#FF9E2C', widthSpan: 1.45, hasBackrest: false, hasFurThrow: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['viking_mead_table', 'nordic_hearth_brazier', 'viking_shield_rack', 'viking_storage_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['smoked_oak', 'pine_frost', 'jarl_crimson'], 'smoked_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.95, 1.55);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasFurThrow = options.hasFurThrow !== undefined ? Boolean(options.hasFurThrow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, hasFurThrow, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        smoked_oak: { wood: '#7D5332', woodDark: '#57371F', iron: '#3A414A', brass: '#D4A24C', fur: '#E8DFCF', leather: '#5A3A22', glow: '#FF9E2C' },
        pine_frost: { wood: '#B48858', woodDark: '#7C5734', iron: '#434C57', brass: '#B8C4D0', fur: '#EEF5FB', leather: '#6A472B', glow: '#00E5FF' },
        jarl_crimson: { wood: '#663E24', woodDark: '#472A17', iron: '#343A42', brass: '#DFAD52', fur: '#9E323D', leather: '#4B2B1B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.smoked_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        seatH: 0.45 * S,
        seatD: 0.46 * S,
        plankThick: 0.064 * S,
        plankGap: 0.008 * S,
        apronH: 0.092 * S,
        legX: (widthSpan * 0.5 - 0.19) * S,
        legThickX: 0.074 * S,
        legFootD: 0.48 * S,
        stretcherY: 0.145 * S,
        stretcherH: 0.068 * S,
        stretcherD: 0.052 * S,
        backH: 0.44 * S,
        backZ: -0.205 * S,
        backTilt: -0.11,
        furThick: 0.044 * S,
        rMedallion: 0.088 * S,
        rRivet: 0.0085 * S,
        rRune: 0.022 * S,
        smoothness: Math.min(2.45, Math.max(2.15, roleProfile.smoothness || 2.3))
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFur = makeMat('mat_bench_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_bench_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matRune = makeMat('mat_bench_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_bench_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#3B2616';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.64, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#F2C97D';
        ctx.lineWidth = w * 0.03;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const x1 = cx + Math.cos(ang) * rad * 0.16;
            const y1 = cy + Math.sin(ang) * rad * 0.16;
            const x2 = cx + Math.cos(ang) * rad * 0.74;
            const y2 = cy + Math.sin(ang) * rad * 0.74;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            const px = -Math.sin(ang) * rad * 0.11;
            const py = Math.cos(ang) * rad * 0.11;
            const xm = cx + Math.cos(ang) * rad * 0.54;
            const ym = cy + Math.sin(ang) * rad * 0.54;
            ctx.beginPath();
            ctx.moveTo(xm - px, ym - py);
            ctx.lineTo(xm + px, ym + py);
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.15, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.46, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.smoked_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_fur) matByName.mat_bench_fur.color.set(p.fur);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
        if (matByName.mat_bench_rune_glow) {
            matByName.mat_bench_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_rune_glow, g, 0.18);
            setNightEmissive(matByName.mat_bench_rune_glow, g, 1.55);
        }
    });

    const seatCenterY = L.seatH - L.plankThick * 0.5;
    const plankD = (L.seatD - L.plankGap) * 0.5;
    const seatFront = markNamedPart(makeMesh(
        'bench_seat_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.plankThick, plankD, 0.015 * S, 2, L.smoothness)),
        matWood
    ));
    seatFront.position.set(0, seatCenterY, (plankD + L.plankGap) * 0.5);
    seatFront.rotation.z = (rand() - 0.5) * 0.008;

    const seatRear = markNamedPart(makeMesh(
        'bench_seat_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.plankThick, plankD, 0.015 * S, 2, L.smoothness)),
        matWood
    ));
    seatRear.position.set(0, seatCenterY, -(plankD + L.plankGap) * 0.5);
    seatRear.rotation.z = (rand() - 0.5) * 0.008;
    animGroup.add(seatFront, seatRear);

    const apronY = L.seatH - L.plankThick - L.apronH * 0.5 + 0.012 * S;
    const apronSpanW = L.legX * 2 + L.legThickX * 0.6;
    const apronZ = L.seatD * 0.5 - 0.068 * S;
    const apronFront = markNamedPart(makeMesh(
        'bench_apron_front',
        makeRecessedPanel(apronSpanW, L.apronH, 0.036 * S, 0.020 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    apronFront.position.set(0, apronY, apronZ);

    const apronRear = markNamedPart(makeMesh(
        'bench_apron_rear',
        makeRecessedPanel(apronSpanW, L.apronH, 0.036 * S, 0.020 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    apronRear.position.set(0, apronY, -apronZ);
    animGroup.add(apronFront, apronRear);

    const legTopY = L.seatH - L.plankThick + 0.018 * S;
    const halfFoot = L.legFootD * 0.5;
    const trestleProfile = [
        [-halfFoot, 0.014 * S],
        [-halfFoot, 0.088 * S],
        [-halfFoot * 0.64, 0.145 * S],
        [-halfFoot * 0.44, 0.22 * S],
        [-halfFoot * 0.72, legTopY],
        [halfFoot * 0.72, legTopY],
        [halfFoot * 0.44, 0.22 * S],
        [halfFoot * 0.64, 0.145 * S],
        [halfFoot, 0.088 * S],
        [halfFoot, 0.014 * S],
        [halfFoot * 0.46, 0.014 * S],
        [halfFoot * 0.26, 0.072 * S],
        [-halfFoot * 0.26, 0.072 * S],
        [-halfFoot * 0.46, 0.014 * S]
    ];
    const trestleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trestleProfile, L.legThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2
    }));

    const finialPts = [
        [-0.085 * S, 0],
        [-0.105 * S, 0.068 * S],
        [-0.055 * S, 0.102 * S],
        [0.055 * S, 0.102 * S],
        [0.105 * S, 0.068 * S],
        [0.085 * S, 0]
    ];
    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.044 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2
    }));

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 7, 5);
    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rRune, 0)));
    const bezelGeo = makeLatheProfile([[0, 0], [L.rRune * 1.38, 0], [L.rRune * 1.24, 0.016 * S], [0, 0.016 * S]], 8);

    const trestleRefs = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * L.legX;

        const trestle = markNamedPart(makeMesh(`bench_trestle_${tag}`, trestleGeo, matWoodDark));
        trestle.position.set(lx, 0, 0);
        animGroup.add(trestle);
        trestleRefs.push(trestle);

        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            const footPad = makeMesh(
                `bench_foot_pad_${tag}_${fTag}`,
                makeRoundedBox(L.legThickX + 0.018 * S, 0.026 * S, 0.115 * S, 0.008 * S, 2, 2.4),
                matIron
            );
            footPad.position.set(lx, 0.013 * S, sz * (halfFoot - 0.060 * S));
            animGroup.add(footPad);
        }

        const mortisePlate = makeMesh(
            `bench_mortise_plate_${tag}`,
            makeRoundedBox(0.014 * S, L.stretcherH + 0.042 * S, L.stretcherD + 0.042 * S, 0.005 * S, 1, 2.5),
            matIron
        );
        mortisePlate.position.set(lx + sgn * (L.legThickX * 0.5 + 0.004 * S), L.stretcherY, 0);
        animGroup.add(mortisePlate);

        const wedge = makeMesh(
            `bench_tenon_wedge_${tag}`,
            makeRoundedBox(0.024 * S, 0.105 * S, 0.026 * S, 0.006 * S, 1, 2.5, 0.74),
            matWood
        );
        wedge.position.set(lx + sgn * (L.legThickX * 0.5 + 0.048 * S), L.stretcherY + 0.004 * S, 0);
        wedge.rotation.z = -sgn * 0.18;
        animGroup.add(wedge);

        const endX = sgn * (L.benchW * 0.5 - 0.042 * S);
        const ironBand = markNamedPart(makeMesh(
            `bench_iron_band_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.plankThick + 0.014 * S, L.seatD + 0.014 * S, 0.008 * S, 2, 2.4)),
            matIron
        ));
        ironBand.position.set(endX, seatCenterY, 0);
        animGroup.add(ironBand);

        for (const rz of [-0.15 * S, 0, 0.15 * S]) {
            const rivTop = makeMesh(`bench_band_rivet_${tag}_${rz >= 0 ? 'p' : 'n'}`, rivetGeo, matBrass, false);
            rivTop.position.set(endX, L.seatH + 0.008 * S, rz);
            animGroup.add(rivTop);
        }

        const finial = markNamedPart(makeMesh(`bench_end_finial_${tag}`, finialGeo, matWoodDark));
        finial.position.set(sgn * (L.benchW * 0.5 - 0.042 * S), L.seatH - 0.012 * S, 0);
        animGroup.add(finial);

        const bezel = makeMesh(`bench_rune_bezel_${tag}`, bezelGeo, matBrass);
        bezel.position.set(lx + sgn * (L.legThickX * 0.5 - 0.002 * S), 0.255 * S, 0);
        bezel.rotation.z = -sgn * Math.PI * 0.5;
        const runeGem = makeMesh(`bench_rune_gem_${tag}`, runeGeo, matRune, false);
        runeGem.position.set(lx + sgn * (L.legThickX * 0.5 + 0.012 * S), 0.255 * S, 0);
        runeGem.scale.set(0.65, 1.15, 0.85);
        animGroup.add(bezel, runeGem);

        makeStrutBetween(
            `bench_knee_brace_${tag}`,
            [lx - sgn * 0.015 * S, L.stretcherY + 0.01 * S, 0],
            [lx - sgn * 0.22 * S, apronY - 0.01 * S, 0],
            0.022 * S,
            matWoodDark,
            { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
        );
    }

    const stretcherLen = L.legX * 2 + L.legThickX + 0.17 * S;
    const stretcher = markNamedPart(makeMesh(
        'bench_stretcher_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, L.stretcherH, L.stretcherD, 0.012 * S, 2, 2.4)),
        matWood
    ));
    stretcher.position.set(0, L.stretcherY, 0);
    animGroup.add(stretcher);

    const hornHookX = -L.legX - L.legThickX * 0.5;
    const sideHook = makeMesh(
        'bench_side_horn_hook',
        makeRoundedBox(0.036 * S, 0.028 * S, 0.028 * S, 0.007 * S, 1, 2.4),
        matIron
    );
    sideHook.position.set(hornHookX - 0.012 * S, 0.30 * S, 0.11 * S);
    const hornPts = [
        [hornHookX - 0.028 * S, 0.305 * S, 0.11 * S],
        [hornHookX - 0.056 * S, 0.235 * S, 0.105 * S],
        [hornHookX - 0.068 * S, 0.165 * S, 0.075 * S],
        [hornHookX - 0.048 * S, 0.125 * S, 0.035 * S]
    ];
    const meadHorn = markNamedPart(makeMesh(
        'bench_mead_horn',
        makeTaperedTube(hornPts, [0.028 * S, 0.022 * S, 0.013 * S, 0.005 * S], 10, 8, { capEnds: true }),
        matFur
    ));
    const hornRim = makeMesh(
        'bench_mead_horn_rim',
        makeRoundedBox(0.060 * S, 0.020 * S, 0.060 * S, 0.008 * S, 1, 2.4),
        matBrass
    );
    hornRim.position.set(hornHookX - 0.028 * S, 0.305 * S, 0.11 * S);
    hornRim.rotation.z = 0.28;
    animGroup.add(sideHook, meadHorn, hornRim);

    let backGroup = null;
    if (hasBackrest) {
        backGroup = makeGroup('bench_backrest_group');
        backGroup.position.set(0, L.seatH - 0.018 * S, L.backZ);
        backGroup.rotation.x = L.backTilt;
        animGroup.add(backGroup);

        const postXs = [-L.legX, 0, L.legX];
        const postTags = ['r', 'c', 'l'];
        const postCapGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.042 * S, 0.024 * S], [0.026 * S, 0.052 * S], [0.034 * S, 0.074 * S], [0, 0.088 * S]
        ], 10);

        for (let i = 0; i < postXs.length; i++) {
            const px = postXs[i];
            const pTag = postTags[i];
            const postH = L.backH + (pTag === 'c' ? 0.025 * S : 0);
            const post = markNamedPart(makeMesh(
                `bench_back_post_${pTag}`,
                makeRoundedBox(0.058 * S, postH, 0.052 * S, 0.012 * S, 2, 2.4),
                matWoodDark
            ));
            post.position.set(px, postH * 0.5 - 0.04 * S, 0);
            const postCap = makeMesh(`bench_back_cap_${pTag}`, postCapGeo, matBrass);
            postCap.position.set(px, postH - 0.045 * S, 0);
            backGroup.add(post, postCap);
        }
        postCapGeo.dispose();

        const railW = L.legX * 2 + 0.16 * S;
        const railH = 0.225 * S;
        const railY = L.backH * 0.58;
        const backRail = markNamedPart(makeMesh(
            'bench_back_rail',
            makeRecessedPanel(railW, railH, 0.046 * S, 0.028 * S, 0.016 * S, 0.007 * S, { upAxis: '+z' }),
            matWood
        ));
        backRail.position.set(0, railY, 0.018 * S);

        const crestRail = makeMesh(
            'bench_back_crest',
            bakeConvexEdgeHighlight(makeRoundedBox(railW + 0.04 * S, 0.048 * S, 0.062 * S, 0.014 * S, 2, 2.3)),
            matWoodDark
        );
        crestRail.position.set(0, railY + railH * 0.5 + 0.014 * S, 0.016 * S);

        const rearSpine = markNamedPart(makeMesh(
            'bench_back_rear_spine',
            makeRoundedBox(railW - 0.04 * S, 0.048 * S, 0.016 * S, 0.005 * S, 1, 2.5),
            matIron
        ));
        rearSpine.position.set(0, railY, -0.028 * S);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `bench_back_rear_brace_${tag}`,
                [sgn * L.legX, 0.05 * S, -0.026 * S],
                [sgn * (L.legX * 0.45), railY, -0.028 * S],
                0.014 * S,
                matIron,
                { parent: backGroup, embed: 0.014 * S, radialSeg: 8 }
            );
            const rRiv = makeMesh(`bench_rear_rivet_${tag}`, rivetGeo, matBrass, false);
            rRiv.position.set(sgn * (L.legX * 0.5), railY, -0.038 * S);
            backGroup.add(rRiv);
        }

        const medGeo = makeLatheProfile([
            [0, 0], [L.rMedallion, 0], [L.rMedallion * 0.96, 0.018 * S], [L.rMedallion * 0.86, 0.024 * S], [0, 0.024 * S]
        ], 16);
        const medallion = markNamedPart(makeMesh('bench_nordic_medallion', medGeo, matBrass));
        medallion.rotation.x = Math.PI * 0.5;
        medallion.position.set(0, railY, 0.044 * S);
        backGroup.add(backRail, crestRail, rearSpine, medallion);

        const crestGem = makeMesh('bench_crest_rune_gem', runeGeo, matRune, false);
        crestGem.position.set(0, railY + railH * 0.5 + 0.016 * S, 0.048 * S);
        crestGem.scale.set(0.9, 1.1, 0.55);
        backGroup.add(crestGem);

        mountSurfaceDecal(
            'bench_medallion_crest_decal',
            medallion,
            matMedallionDecal,
            [L.rMedallion * 1.62, L.rMedallion * 1.62],
            { face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: medallion }
        );
        medGeo.dispose();
    }

    if (hasFurThrow) {
        const furW = L.benchW * 0.58;
        const furX = -0.035 * S;
        const furTopY = L.seatH + L.furThick * 0.46;
        const furRunner = markNamedPart(makeMesh(
            'bench_fur_runner',
            makeRoundedBox(furW, L.furThick, L.seatD * 0.88, 0.020 * S, 3, 2.2),
            matFur
        ));
        furRunner.position.set(furX, furTopY, 0.01 * S);

        const furDrapeF = makeMesh(
            'bench_fur_drape_front',
            makeRoundedBox(furW * 0.92, 0.095 * S, 0.034 * S, 0.014 * S, 2, 2.2),
            matFur
        );
        furDrapeF.position.set(furX, L.seatH - 0.026 * S, L.seatD * 0.5 + 0.008 * S);
        furDrapeF.rotation.x = 0.08;

        const furDrapeB = makeMesh(
            'bench_fur_drape_rear',
            makeRoundedBox(furW * 0.88, 0.072 * S, 0.030 * S, 0.012 * S, 2, 2.2),
            matFur
        );
        furDrapeB.position.set(furX, L.seatH - 0.018 * S, -L.seatD * 0.5 - 0.006 * S);
        furDrapeB.rotation.x = -0.07;

        const tuftGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.1, scaleX: 1.4, scaleY: 0.65, scaleZ: 0.9, seed: 42 });
        for (let i = -2; i <= 2; i++) {
            const tuft = makeMesh(`bench_fur_tuft_${i + 2}`, tuftGeo, matFur);
            tuft.position.set(furX + i * (furW * 0.19), L.seatH - 0.068 * S, L.seatD * 0.5 + 0.012 * S);
            tuft.rotation.z = (rand() - 0.5) * 0.25;
            animGroup.add(tuft);
        }
        tuftGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = furX + sgn * (furW * 0.36);
            const strap = makeMesh(
                `bench_leather_strap_${tag}`,
                makeRoundedBox(0.034 * S, L.furThick + 0.010 * S, L.seatD * 0.90, 0.008 * S, 2, 2.4),
                matLeather
            );
            strap.position.set(sx, furTopY + 0.002 * S, 0.01 * S);
            const buckle = makeMesh(
                `bench_strap_buckle_${tag}`,
                makeRoundedBox(0.044 * S, 0.016 * S, 0.038 * S, 0.005 * S, 1, 2.5),
                matBrass
            );
            buckle.position.set(sx, furTopY + L.furThick * 0.5 + 0.004 * S, L.seatD * 0.30);
            animGroup.add(strap, buckle);
        }
        animGroup.add(furRunner, furDrapeF, furDrapeB);
    }

    trestleGeo.dispose();
    finialGeo.dispose();
    rivetGeo.dispose();
    runeGeo.dispose();
    bezelGeo.dispose();

    const seatSurfaceY = L.seatH + (hasFurThrow ? L.furThick * 0.85 : 0);
    addSocket('seat_point', animGroup, [0, seatSurfaceY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.24, seatSurfaceY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.24, seatSurfaceY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });

    addAutoCollider([seatFront, seatRear, ...trestleRefs], {
        name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    if (backGroup) {
        addAutoCollider(backGroup, {
            name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}