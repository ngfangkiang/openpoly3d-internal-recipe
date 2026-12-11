// Asset: gothic_canopy_bed | Pack: interior | OpenPoly3D V1.0 Recipe
// Gothic four-poster canopy bed with pointed-arch tracery, draped velvet curtains, wrought-iron lanterns, and sliding under-bed trundle drawer.
// Rig: hinge_mechanism (prismatic_slide trundle drawer) | Pivot: bottom-center | Faces: +Z

export const meta = {
    id: 'gothic_canopy_bed',
    name: 'Gothic Canopy Bed',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.38, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bed', 'openable_drawer', 'surface_placement', 'gothic_decor'],
    sceneTags: ['bed', 'canopy_bed', 'gothic', 'victorian', 'furniture', 'interior', 'bedroom', 'wood', 'velvet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'cathedral_plum', 'ivory_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.75, min: 1.45, max: 2.05, step: 0.15 },
        canopyStyle: { type: 'select', group: 'structure', default: 'royal_drapes', options: ['royal_drapes', 'bare_frame', 'cathedral_spire'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Crimson Canopy',
            values: { colorway: 'obsidian_crimson', accentColor: '', widthSpan: 1.75, canopyStyle: 'royal_drapes', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ivory Four-Poster',
            values: { colorway: 'ivory_gold', accentColor: '', widthSpan: 1.45, canopyStyle: 'bare_frame', openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Cathedral Spire Bed',
            values: { colorway: 'cathedral_plum', accentColor: '', widthSpan: 2.05, canopyStyle: 'cathedral_spire', openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Candlelit Midnight Chamber',
            values: { colorway: 'obsidian_crimson', accentColor: '#FF9E2C', widthSpan: 1.75, canopyStyle: 'cathedral_spire', openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Plum Skeletal Gothic Frame',
            values: { colorway: 'cathedral_plum', accentColor: '#C084FC', widthSpan: 1.90, canopyStyle: 'bare_frame', openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gothic_nightstand_cabinet', 'gothic_iron_chandelier', 'gothic_velvet_armchair', 'gothic_wardrobe_armoire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'cathedral_plum', 'ivory_gold'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.45, 2.05, 1.75);
    const canopyStyle = pick(options.canopyStyle, ['royal_drapes', 'bare_frame', 'cathedral_spire'], 'royal_drapes');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, canopyStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: {
            wood: '#322428', woodTrim: '#4E3538', velvet: '#7D192B', velvetDark: '#52101D',
            linen: '#EFE5D8', iron: '#2A2E36', brass: '#D4A24C', glass: '#A8D4E6', glow: '#FF9E2C'
        },
        cathedral_plum: {
            wood: '#2E2638', woodTrim: '#493B57', velvet: '#5C2766', velvetDark: '#3A1742',
            linen: '#EAE6F2', iron: '#343844', brass: '#C9A86A', glass: '#B5C8E8', glow: '#FFB85C'
        },
        ivory_gold: {
            wood: '#C8B9A6', woodTrim: '#A99680', velvet: '#2C4A5E', velvetDark: '#1C3140',
            linen: '#FAF5EC', iron: '#4B4A4E', brass: '#D9AE54', glass: '#C2E4F2', glow: '#FFD27A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasDrapes = canopyStyle !== 'bare_frame';
    const hasSpireCrown = canopyStyle === 'cathedral_spire';
    const bedW = widthSpan * S;
    const bedD = 2.12 * S;
    const postW = 0.098 * S;
    const postX = bedW * 0.5 - postW * 0.5;
    const postZ = bedD * 0.5 - postW * 0.5;
    const frameBotY = 0.12 * S;
    const frameH = 0.22 * S;
    const deckTopY = frameBotY + frameH;
    const mattressH = 0.18 * S;
    const mattressTopY = deckTopY - 0.02 * S + mattressH;
    const canopyY = 2.04 * S;

    const L = strictLayout({
        S,
        bedW,
        bedD,
        postW,
        postX,
        postZ,
        postH: 2.16 * S,
        frameBotY,
        frameH,
        deckTopY,
        mattressW: bedW - postW * 1.65,
        mattressD: bedD - postW * 1.70,
        mattressH,
        mattressTopY,
        headboardH: 1.44 * S,
        footboardH: 0.72 * S,
        canopyY,
        corniceH: 0.11 * S,
        drawerW: bedW * 0.56,
        drawerH: 0.155 * S,
        drawerD: 0.52 * S,
        drawerStroke: 0.36 * S,
        rPostBase: 0.068 * S,
        rFinial: 0.056 * S,
        rBolster: 0.088 * S,
        rMedallion: 0.145 * S,
        rLantern: 0.062 * S,
        hasDrapes,
        hasSpireCrown,
        smoothness: roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.4) : 2.4
    });

    const matWood = makeMat('mat_gothic_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodTrim = makeMat('mat_gothic_wood_trim', 'secondary_trim', {
        color: pal.woodTrim, roughness: 0.64, metalness: 0.04, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_gothic_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matVelvetDark = makeMat('mat_gothic_velvet_dark', 'cloth_accent', {
        color: pal.velvetDark, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLinen = makeMat('mat_gothic_linen', 'primary_surface', {
        color: pal.linen, roughness: 0.84, metalness: 0.01, microKind: 'cloth'
    });
    const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_gothic_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gothic_candle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_gothic_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
        grad.addColorStop(0, '#5C1826');
        grad.addColorStop(0.75, '#2A1018');
        grad.addColorStop(1, '#1A0B10');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.016;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const px = cx + Math.cos(a) * rad * 0.56;
            const py = cy + Math.sin(a) * rad * 0.56;
            ctx.beginPath();
            ctx.arc(px, py, rad * 0.24, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = '#E8C068';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.52);
        ctx.quadraticCurveTo(cx + rad * 0.22, cy - rad * 0.12, cx, cy + rad * 0.44);
        ctx.quadraticCurveTo(cx - rad * 0.22, cy - rad * 0.12, cx, cy - rad * 0.52);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF0C2';
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gothic_wood) matByName.mat_gothic_wood.color.set(p.wood);
        if (matByName.mat_gothic_wood_trim) matByName.mat_gothic_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_gothic_velvet) matByName.mat_gothic_velvet.color.set(p.velvet);
        if (matByName.mat_gothic_velvet_dark) matByName.mat_gothic_velvet_dark.color.set(p.velvetDark);
        if (matByName.mat_gothic_linen) matByName.mat_gothic_linen.color.set(p.linen);
        if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
        if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
        if (matByName.mat_gothic_candle_glow) {
            matByName.mat_gothic_candle_glow.color.set(g);
            setDayEmissive(matByName.mat_gothic_candle_glow, g, 0.28);
            setNightEmissive(matByName.mat_gothic_candle_glow, g, 1.65);
        }
    });

    // 1. FOUR CORNER POSTS WITH TURNED BUN FEET, CAPITALS & GOTHIC FINIALS
    const bunFootGeo = makeLatheProfile([
        [0, 0],
        [L.rPostBase * 0.72, 0],
        [L.rPostBase * 1.02, 0.045 * S],
        [L.rPostBase * 0.96, 0.092 * S],
        [L.rPostBase * 0.68, 0.125 * S],
        [L.rPostBase * 0.84, 0.148 * S],
        [0, 0.148 * S]
    ], 12);
    const postRingGeo = makeLatheProfile([
        [0, 0],
        [L.postW * 0.66, 0.014 * S],
        [L.postW * 0.76, 0.036 * S],
        [L.postW * 0.62, 0.062 * S],
        [0, 0.068 * S]
    ], 12);
    const finialProfile = L.hasSpireCrown
        ? [
            [0, 0], [L.rFinial * 1.05, 0.02 * S], [L.rFinial * 0.72, 0.07 * S],
            [L.rFinial * 0.96, 0.12 * S], [L.rFinial * 0.44, 0.19 * S],
            [L.rFinial * 0.62, 0.24 * S], [L.rFinial * 0.24, 0.34 * S],
            [L.rFinial * 0.06, 0.44 * S], [0, 0.46 * S]
        ]
        : [
            [0, 0], [L.rFinial * 0.98, 0.02 * S], [L.rFinial * 0.65, 0.07 * S],
            [L.rFinial * 0.86, 0.12 * S], [L.rFinial * 0.36, 0.19 * S],
            [L.rFinial * 0.08, 0.26 * S], [0, 0.28 * S]
        ];
    const finialGeo = makeLatheProfile(finialProfile, 10);
    const postShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - 0.11 * S, L.postW, 0.022 * S, 2, L.smoothness));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.postX;
            const pz = sz * L.postZ;

            const foot = markNamedPart(makeMesh(`bed_foot_${tag}`, bunFootGeo, matWood));
            foot.position.set(px, 0, pz);

            const shaft = markNamedPart(makeMesh(`bed_post_${tag}`, postShaftGeo, matWood));
            shaft.position.set(px, 0.12 * S + (L.postH - 0.11 * S) * 0.5, pz);

            const ringLow = makeMesh(`bed_post_collar_low_${tag}`, postRingGeo, matWoodTrim);
            ringLow.position.set(px, L.footboardH - 0.02 * S, pz);

            const ringCap = makeMesh(`bed_post_capital_${tag}`, postRingGeo, matBrass);
            ringCap.position.set(px, L.canopyY - 0.09 * S, pz);

            const finial = makeMesh(`bed_finial_${tag}`, finialGeo, L.hasSpireCrown ? matBrass : matWoodTrim);
            finial.position.set(px, L.canopyY + L.corniceH - 0.01 * S, pz);

            animGroup.add(foot, shaft, ringLow, ringCap, finial);
        }
    }
    bunFootGeo.dispose();
    postRingGeo.dispose();
    finialGeo.dispose();
    postShaftGeo.dispose();

    // 2. BED BASE APRONS, INNER DECK & RECESSED UNDER-BED TRUNDLE BAY
    const apronY = L.frameBotY + L.frameH * 0.5;
    const sideApronD = L.bedD - L.postW * 1.45;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `bed_apron_side_${tag}`,
            makeRecessedPanel(0.052 * S, L.frameH, sideApronD, 0.032 * S, 0.016 * S, 0.008 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        ));
        sideApron.position.set(sx * (L.bedW * 0.5 - 0.042 * S), apronY, 0);
        animGroup.add(sideApron);

        const brassRail = makeMesh(
            `bed_side_trim_${tag}`,
            makeRoundedBox(0.018 * S, 0.022 * S, sideApronD - 0.04 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        brassRail.position.set(sx * (L.bedW * 0.5 - 0.014 * S), L.frameBotY + 0.024 * S, 0);
        animGroup.add(brassRail);
    }

    const backApronW = L.bedW - L.postW * 1.45;
    const backApron = markNamedPart(makeMesh(
        'bed_apron_back',
        makeRecessedPanel(backApronW, L.frameH, 0.052 * S, 0.032 * S, 0.016 * S, 0.008 * S),
        matWood
    ));
    backApron.rotation.y = Math.PI;
    backApron.position.set(0, apronY, -L.bedD * 0.5 + 0.042 * S);
    animGroup.add(backApron);

    // Front apron split around the recessed trundle drawer bay (zero blind sealed door)
    const frontBayW = L.drawerW + 0.03 * S;
    const frontPierW = Math.max(0.14 * S, (backApronW - frontBayW) * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pier = makeMesh(
            `bed_front_apron_pier_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(frontPierW, L.frameH, 0.056 * S, 0.010 * S, 2, L.smoothness)),
            matWood
        );
        pier.position.set(sx * (frontBayW * 0.5 + frontPierW * 0.5), apronY, L.bedD * 0.5 - 0.044 * S);
        animGroup.add(pier);
    }
    const frontRailTop = makeMesh(
        'bed_front_apron_lintel',
        makeRoundedBox(frontBayW + 0.02 * S, 0.032 * S, 0.056 * S, 0.007 * S, 1, 2.5),
        matWoodTrim
    );
    frontRailTop.position.set(0, L.deckTopY - 0.016 * S, L.bedD * 0.5 - 0.044 * S);
    animGroup.add(frontRailTop);

    // Recessed drawer housing bay + solid mattress support platform above
    const trundleHousing = makeMesh(
        'bed_trundle_housing',
        makeRecessedPanel(frontBayW + 0.04 * S, L.frameH - 0.01 * S, L.drawerD + 0.08 * S, 0.024 * S, L.drawerD + 0.04 * S, 0.006 * S, { upAxis: '+z' }),
        matWoodTrim
    );
    trundleHousing.position.set(0, apronY - 0.004 * S, L.bedD * 0.5 - 0.05 * S - (L.drawerD + 0.08 * S) * 0.5);
    animGroup.add(trundleHousing);

    const baseDeck = makeMesh(
        'bed_slat_deck',
        makeRoundedBox(L.mattressW + 0.04 * S, 0.044 * S, L.mattressD + 0.04 * S, 0.010 * S, 1, 2.5),
        matWoodTrim
    );
    baseDeck.position.set(0, L.deckTopY - 0.022 * S, 0);
    animGroup.add(baseDeck);

    // 3. ARTICULATED UNDER-BED TRUNDLE DRAWER (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_trundle_pivot', animGroup, [0, apronY - 0.01 * S, L.bedD * 0.5 - 0.05 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_trundle_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'bed_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWoodTrim
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'bed_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.028 * S, 0.009 * S, 2, L.smoothness)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.012 * S);

    const drawerTrimFrame = makeMesh(
        'bed_drawer_trim',
        makeRoundedBox(L.drawerW - 0.04 * S, L.drawerH - 0.036 * S, 0.012 * S, 0.005 * S, 1, 2.5),
        matWoodTrim
    );
    drawerTrimFrame.position.set(0, 0, 0.026 * S);

    // Folded spare velvet throw & brass-clasped grimoire resting inside trundle drawer
    const drawerCloth = makeMesh(
        'bed_drawer_folded_throw',
        makeRoundedBox(L.drawerW * 0.42, 0.062 * S, L.drawerD * 0.62, 0.022 * S, 2, 2.2),
        matVelvet
    );
    drawerCloth.position.set(-L.drawerW * 0.18, -0.018 * S, -L.drawerD * 0.48);

    const drawerTome = makeMesh(
        'bed_drawer_grimoire',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.046 * S, 0.26 * S, 0.008 * S, 2, 2.5)),
        matVelvetDark
    );
    drawerTome.position.set(L.drawerW * 0.20, -0.024 * S, -L.drawerD * 0.48);
    drawerTome.rotation.y = 0.08;
    const tomeClasp = makeMesh('bed_drawer_grimoire_clasp', makeRoundedBox(0.032 * S, 0.052 * S, 0.058 * S, 0.006 * S, 1, 2.5), matBrass);
    tomeClasp.position.set(L.drawerW * 0.20 - 0.095 * S, -0.024 * S, -L.drawerD * 0.48);

    drawerOff.add(drawerBox, drawerFront, drawerTrimFrame, drawerCloth, drawerTome, tomeClasp);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.drawerW * 0.28);
        const plate = makeMesh(`bed_drawer_plate_${tag}`, makeRoundedBox(0.058 * S, 0.058 * S, 0.012 * S, 0.014 * S, 1, 2.4), matBrass);
        plate.position.set(px, 0, 0.034 * S);
        const ring = makeMesh(`bed_drawer_pull_${tag}`, new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12), matBrass);
        ring.position.set(px, -0.014 * S, 0.045 * S);
        drawerOff.add(plate, ring);
    }

    // 4. POINTED-ARCH GOTHIC HEADBOARD (-Z) WITH FRONT & REAR WAINSCOTING
    const hbW = L.bedW - L.postW * 1.40;
    const hbBaseY = L.deckTopY - 0.02 * S;
    const hbMidY = hbBaseY + (L.headboardH - hbBaseY) * 0.62;
    const hbPeakY = L.headboardH + (L.hasSpireCrown ? 0.14 * S : 0.04 * S);
    const hbPts = [
        [-hbW * 0.5, hbBaseY],
        [hbW * 0.5, hbBaseY],
        [hbW * 0.5, hbMidY],
        [hbW * 0.36, hbMidY + (hbPeakY - hbMidY) * 0.48],
        [hbW * 0.16, hbMidY + (hbPeakY - hbMidY) * 0.84],
        [0, hbPeakY],
        [-hbW * 0.16, hbMidY + (hbPeakY - hbMidY) * 0.84],
        [-hbW * 0.36, hbMidY + (hbPeakY - hbMidY) * 0.48],
        [-hbW * 0.5, hbMidY]
    ];
    const hbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hbPts, 0.068 * S, 0.014 * S, { axis: 'z', bevelSegments: 2 }));
    const headboard = markNamedPart(makeMesh('bed_headboard_arch', hbGeo, matWood));
    headboard.position.set(0, 0, -L.postZ);
    animGroup.add(headboard);

    // Front padded velvet panel + gothic iron lancet tracery ribs
    const hbPadH = 0.66 * S;
    const hbPadY = hbBaseY + hbPadH * 0.5 + 0.06 * S;
    const hbVelvetPad = markNamedPart(makeMesh(
        'bed_headboard_velvet_pad',
        makeRoundedBox(hbW * 0.78, hbPadH, 0.052 * S, 0.024 * S, 3, 2.2),
        matVelvet
    ));
    hbVelvetPad.position.set(0, hbPadY, -L.postZ + 0.046 * S);
    animGroup.add(hbVelvetPad);

    // Decorative gothic pointed arch iron molding on headboard upper face
    const hbArchZ = -L.postZ + 0.048 * S;
    const hbIronArchL = makeMesh(
        'bed_headboard_tracery_l',
        makeTaperedTube([
            [-hbW * 0.38, hbPadY + hbPadH * 0.32, hbArchZ],
            [-hbW * 0.28, hbMidY + (hbPeakY - hbMidY) * 0.42, hbArchZ],
            [-hbW * 0.12, hbMidY + (hbPeakY - hbMidY) * 0.78, hbArchZ],
            [0, hbPeakY - 0.05 * S, hbArchZ]
        ], 0.014 * S, 12, 8),
        matIron
    );
    const hbIronArchR = makeMesh(
        'bed_headboard_tracery_r',
        makeTaperedTube([
            [hbW * 0.38, hbPadY + hbPadH * 0.32, hbArchZ],
            [hbW * 0.28, hbMidY + (hbPeakY - hbMidY) * 0.42, hbArchZ],
            [hbW * 0.12, hbMidY + (hbPeakY - hbMidY) * 0.78, hbArchZ],
            [0, hbPeakY - 0.05 * S, hbArchZ]
        ], 0.014 * S, 12, 8),
        matIron
    );
    animGroup.add(hbIronArchL, hbIronArchR);

    // Central circular brass gothic medallion + 512px heraldic rose decal
    const medY = hbMidY + (hbPeakY - hbMidY) * 0.34;
    const medGeo = makeLatheProfile([
        [0, 0],
        [L.rMedallion, 0],
        [L.rMedallion, 0.022 * S],
        [L.rMedallion * 0.88, 0.032 * S],
        [0, 0.032 * S]
    ], 16);
    const medMesh = markNamedPart(makeMesh('bed_headboard_medallion', medGeo, matBrass));
    medMesh.rotation.x = Math.PI * 0.5;
    medMesh.position.set(0, medY, -L.postZ + 0.034 * S);
    animGroup.add(medMesh);
    medGeo.dispose();

    const decalDiskDia = L.rMedallion * 1.62;
    mountSurfaceDecal('bed_headboard_crest_decal', medMesh, matCrestDecal, [decalDiskDia, decalDiskDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S
    });

    // Rear headboard wainscoting & wrought-iron spine strap (Back-3/4 Polish!)
    const rearPanel = markNamedPart(makeMesh(
        'bed_headboard_rear_wainscot',
        makeRecessedPanel(hbW * 0.82, (hbMidY - hbBaseY) * 0.84, 0.032 * S, 0.038 * S, 0.014 * S, 0.007 * S),
        matWoodTrim
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, hbBaseY + (hbMidY - hbBaseY) * 0.48, -L.postZ - 0.044 * S);
    const rearIronSpine = makeMesh(
        'bed_headboard_rear_spine',
        makeRoundedBox(0.044 * S, (hbPeakY - hbBaseY) * 0.78, 0.018 * S, 0.006 * S, 1, 2.5),
        matIron
    );
    rearIronSpine.position.set(0, hbBaseY + (hbPeakY - hbBaseY) * 0.44, -L.postZ - 0.056 * S);
    animGroup.add(rearPanel, rearIronSpine);

    // 5. CARVED GOTHIC FOOTBOARD (+Z) WITH IRON LANCET SPINDLES
    const fbRailY = L.footboardH - 0.03 * S;
    const fbRail = markNamedPart(makeMesh(
        'bed_footboard_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(hbW, 0.062 * S, 0.068 * S, 0.016 * S, 2, L.smoothness)),
        matWood
    ));
    fbRail.position.set(0, fbRailY, L.postZ);
    animGroup.add(fbRail);

    const fbSpindleCount = 5;
    for (let i = 0; i < fbSpindleCount; i++) {
        const u = (i / (fbSpindleCount - 1)) * 2 - 1;
        const sxPos = u * (hbW * 0.38);
        makeStrutBetween(
            `bed_footboard_spindle_${i}`,
            [sxPos, L.deckTopY - 0.01 * S, L.postZ],
            [sxPos, fbRailY - 0.02 * S, L.postZ],
            [0.012 * S, 0.012 * S],
            matIron,
            { parent: animGroup, embed: 0.014 * S }
        );
        const stud = makeMesh(`bed_footboard_rosette_${i}`, new THREE.SphereGeometry(0.018 * S, 8, 6), matBrass);
        stud.position.set(sxPos, fbRailY, L.postZ + 0.036 * S);
        animGroup.add(stud);
    }

    // 6. MATTRESS, LAYERED VELVET DUVET, THROW BLANKET & BOLSTER PILLOWS
    const mattress = markNamedPart(makeMesh(
        'bed_mattress',
        makeRoundedBox(L.mattressW, L.mattressH, L.mattressD, 0.058 * S, 3, 2.2),
        matLinen
    ));
    mattress.position.set(0, L.deckTopY - 0.02 * S + L.mattressH * 0.5, 0);
    animGroup.add(mattress);

    const duvetD = L.mattressD * 0.70;
    const duvetZ = L.mattressD * 0.5 - duvetD * 0.5 + 0.012 * S;
    const duvet = markNamedPart(makeMesh(
        'bed_velvet_duvet',
        makeRoundedBox(L.mattressW + 0.036 * S, L.mattressH * 0.76, duvetD, 0.052 * S, 3, 2.2),
        matVelvet
    ));
    duvet.position.set(0, L.mattressTopY - L.mattressH * 0.28 + 0.024 * S, duvetZ);
    animGroup.add(duvet);

    // Folded linen turnover cuff at top of duvet
    const duvetCuff = makeMesh(
        'bed_duvet_turnover_cuff',
        makeRoundedBox(L.mattressW + 0.044 * S, 0.056 * S, 0.19 * S, 0.024 * S, 2, 2.2),
        matLinen
    );
    duvetCuff.position.set(0, L.mattressTopY + 0.028 * S, duvetZ - duvetD * 0.5 + 0.08 * S);
    animGroup.add(duvetCuff);

    // Asymmetric diagonal velvet throw blanket draped across the lower-right corner
    const throwBlanket = makeMesh(
        'bed_asymmetric_throw',
        makeRoundedBox(L.mattressW * 0.48, 0.038 * S, 0.36 * S, 0.016 * S, 2, 2.2),
        matVelvetDark
    );
    throwBlanket.position.set(-L.mattressW * 0.24, L.mattressTopY + 0.032 * S, L.mattressD * 0.26);
    throwBlanket.rotation.y = 0.14;
    animGroup.add(throwBlanket);

    // Two plump propped sleeping pillows + central gothic velvet bolster roll
    const pillowW = L.mattressW * 0.39;
    const pillowGeo = makeRoundedBox(pillowW, 0.14 * S, 0.34 * S, 0.056 * S, 3, 2.15);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`bed_pillow_${tag}`, pillowGeo, matLinen));
        pil.position.set(sx * (L.mattressW * 0.23), L.mattressTopY + 0.078 * S, -L.mattressD * 0.34);
        pil.rotation.set(0.32, sx * -0.06 + (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.03);
        animGroup.add(pil);
    }
    pillowGeo.dispose();

    const bolsterLen = L.mattressW * 0.44;
    const bolsterGeo = makeLatheProfile([
        [0, -bolsterLen * 0.5],
        [L.rBolster * 0.72, -bolsterLen * 0.48],
        [L.rBolster, -bolsterLen * 0.38],
        [L.rBolster * 1.04, 0],
        [L.rBolster, bolsterLen * 0.38],
        [L.rBolster * 0.72, bolsterLen * 0.48],
        [0, bolsterLen * 0.5]
    ], 12);
    const bolster = markNamedPart(makeMesh('bed_bolster_pillow', bolsterGeo, matVelvetDark));
    bolster.rotation.z = Math.PI * 0.5;
    bolster.position.set(0, L.mattressTopY + L.rBolster * 0.76, -L.mattressD * 0.20);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    for (const sx of [-1, 1]) {
        const tassel = makeMesh(`bed_bolster_tassel_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.024 * S, 8, 6), matBrass);
        tassel.position.set(sx * (bolsterLen * 0.5 + 0.012 * S), L.mattressTopY + L.rBolster * 0.76, -L.mattressD * 0.20);
        animGroup.add(tassel);
    }

    // 7. UPPER CANOPY CORNICE, POINTED GOTHIC ARCH SPANDRELS & VAULTED CROSS-RIBS
    const beamH = L.corniceH;
    const beamT = 0.076 * S;
    const spanX = L.bedW - L.postW * 0.5;
    const spanZ = L.bedD - L.postW * 0.5;

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const beam = markNamedPart(makeMesh(
            `bed_canopy_beam_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(spanX, beamH, beamT, 0.016 * S, 2, L.smoothness)),
            matWood
        ));
        beam.position.set(0, L.canopyY + beamH * 0.5, sz * L.postZ);
        const cap = makeMesh(
            `bed_canopy_cornice_${tag}`,
            makeRoundedBox(spanX + 0.044 * S, 0.032 * S, beamT + 0.036 * S, 0.010 * S, 2, 2.4),
            matWoodTrim
        );
        cap.position.set(0, L.canopyY + beamH + 0.012 * S, sz * L.postZ);
        animGroup.add(beam, cap);

        // Pointed gothic iron valance arch hanging below front & back beams
        const archPts = [
            [-L.postX + 0.04 * S, L.canopyY - 0.16 * S, sz * L.postZ],
            [-L.postX * 0.45, L.canopyY - 0.05 * S, sz * L.postZ],
            [0, L.canopyY - 0.01 * S, sz * L.postZ],
            [L.postX * 0.45, L.canopyY - 0.05 * S, sz * L.postZ],
            [L.postX - 0.04 * S, L.canopyY - 0.16 * S, sz * L.postZ]
        ];
        const archTube = makeMesh(`bed_canopy_arch_${tag}`, makeTaperedTube(archPts, 0.014 * S, 12, 8), matIron);
        animGroup.add(archTube);
    }

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const beam = markNamedPart(makeMesh(
            `bed_canopy_beam_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(beamT, beamH, spanZ - 0.04 * S, 0.016 * S, 2, L.smoothness)),
            matWood
        ));
        beam.position.set(sx * L.postX, L.canopyY + beamH * 0.5, 0);
        const cap = makeMesh(
            `bed_canopy_cornice_${tag}`,
            makeRoundedBox(beamT + 0.036 * S, 0.032 * S, spanZ + 0.016 * S, 0.010 * S, 2, 2.4),
            matWoodTrim
        );
        cap.position.set(sx * L.postX, L.canopyY + beamH + 0.012 * S, 0);
        animGroup.add(beam, cap);

        const sideArchPts = [
            [sx * L.postX, L.canopyY - 0.16 * S, -L.postZ + 0.04 * S],
            [sx * L.postX, L.canopyY - 0.05 * S, -L.postZ * 0.45],
            [sx * L.postX, L.canopyY - 0.01 * S, 0],
            [sx * L.postX, L.canopyY - 0.05 * S, L.postZ * 0.45],
            [sx * L.postX, L.canopyY - 0.16 * S, L.postZ - 0.04 * S]
        ];
        const sideArch = makeMesh(`bed_canopy_arch_${tag}`, makeTaperedTube(sideArchPts, 0.014 * S, 12, 8), matIron);
        animGroup.add(sideArch);
    }

    // Vaulted diagonal iron canopy ribs meeting at central gothic boss (Top-Down Polish!)
    const vaultPeakY = L.canopyY + beamH + (L.hasSpireCrown ? 0.26 * S : 0.16 * S);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `bed_vault_rib_${tag}`,
                [sx * L.postX, L.canopyY + beamH * 0.5, sz * L.postZ],
                [0, vaultPeakY, 0],
                [0.016 * S, 0.013 * S],
                matIron,
                { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    const bossGeo = makeLatheProfile([
        [0, -0.09 * S], [0.032 * S, -0.06 * S], [0.068 * S, 0],
        [0.052 * S, 0.05 * S], [0.018 * S, 0.11 * S], [0, 0.13 * S]
    ], 10);
    const vaultBoss = markNamedPart(makeMesh('bed_canopy_vault_boss', bossGeo, matBrass));
    vaultBoss.position.set(0, vaultPeakY, 0);
    animGroup.add(vaultBoss);
    bossGeo.dispose();

    // 8. STRUCTURE KNOB: VELVET CANOPY DRAPES, TIEBACKS & WROUGHT-IRON POST LANTERNS
    if (L.hasDrapes) {
        const drapeBotY = L.deckTopY + 0.02 * S;
        const drapeH = L.canopyY - drapeBotY + 0.02 * S;
        const drapeGeo = makeLatheProfile([
            [0, 0],
            [0.118 * S, 0.01 * S],
            [0.132 * S, drapeH * 0.14],
            [0.105 * S, drapeH * 0.34],
            [0.062 * S, drapeH * 0.46],
            [0.092 * S, drapeH * 0.62],
            [0.128 * S, drapeH * 0.84],
            [0.112 * S, drapeH],
            [0, drapeH]
        ], 12, [1.12, 1.0, 0.92]);

        const tieRingGeo = new THREE.TorusGeometry(0.072 * S, 0.013 * S, 8, 14);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const dx = sx * (L.postX - 0.055 * S);
                const dz = sz * (L.postZ - 0.055 * S);

                const drape = markNamedPart(makeMesh(`bed_canopy_drape_${tag}`, drapeGeo, matVelvet));
                drape.position.set(dx, drapeBotY, dz);
                animGroup.add(drape);

                const tieRing = makeMesh(`bed_drape_tieback_${tag}`, tieRingGeo, matBrass);
                tieRing.rotation.x = Math.PI * 0.5;
                tieRing.position.set(dx, drapeBotY + drapeH * 0.46, dz);
                animGroup.add(tieRing);
            }
        }
        drapeGeo.dispose();
        tieRingGeo.dispose();

        // Scalloped velvet canopy valance curtains along front & sides
        const frontValance = makeMesh(
            'bed_canopy_valance_front',
            makeSubdividedSheet(spanX - 0.16 * S, 0.22 * S, 0.018 * S, {
                segX: 14, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.98,
                pleatAmp: 0.016 * S, pleatCount: 7, centered: false
            }),
            matVelvetDark
        );
        frontValance.position.set(0, L.canopyY + 0.02 * S, L.postZ + 0.044 * S);
        animGroup.add(frontValance);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const sideValance = makeMesh(
                `bed_canopy_valance_${tag}`,
                makeSubdividedSheet(spanZ - 0.22 * S, 0.22 * S, 0.018 * S, {
                    segX: 16, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.98,
                    pleatAmp: 0.016 * S, pleatCount: 8, centered: false
                }),
                matVelvetDark
            );
            sideValance.rotation.y = sx * Math.PI * 0.5;
            sideValance.position.set(sx * (L.postX + 0.044 * S), L.canopyY + 0.02 * S, 0);
            animGroup.add(sideValance);
        }

        // Twin wrought-iron post lanterns on front posts (+Z) with warm candle glow
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.72, 0.055 * S],
            [L.rLantern * 0.22, 0.105 * S], [0, 0.118 * S]
        ], 8);
        const lanternBaseGeo = makeLatheProfile([
            [0, -0.036 * S], [L.rLantern * 0.42, -0.022 * S],
            [L.rLantern * 1.02, 0], [L.rLantern * 1.02, 0.018 * S], [0, 0.018 * S]
        ], 8);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const postFrontZ = L.postZ + L.postW * 0.45;
            const lanX = sx * (L.postX + 0.12 * S);
            const lanY = 1.66 * S;
            const lanZ = postFrontZ + 0.07 * S;

            const bracketPts = [
                [sx * L.postX, lanY + 0.12 * S, L.postZ],
                [sx * (L.postX + 0.06 * S), lanY + 0.16 * S, postFrontZ + 0.04 * S],
                [lanX, lanY + 0.15 * S, lanZ],
                [lanX, lanY + 0.09 * S, lanZ]
            ];
            const bracket = makeMesh(`bed_lantern_bracket_${tag}`, makeTaperedTube(bracketPts, 0.010 * S, 10, 6), matIron);
            const cap = makeMesh(`bed_lantern_cap_${tag}`, lanternCapGeo, matIron);
            cap.position.set(lanX, lanY - 0.01 * S, lanZ);
            const base = makeMesh(`bed_lantern_base_${tag}`, lanternBaseGeo, matIron);
            base.position.set(lanX, lanY - 0.155 * S, lanZ);
            const glass = makeMesh(`bed_lantern_glass_${tag}`, new THREE.CylinderGeometry(L.rLantern * 0.84, L.rLantern * 0.72, 0.145 * S, 8), matGlass, false);
            glass.position.set(lanX, lanY - 0.078 * S, lanZ);
            const candle = makeMesh(`bed_lantern_candle_${tag}`, new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.068 * S, 8), matLinen, false);
            candle.position.set(lanX, lanY - 0.108 * S, lanZ);
            const flame = makeMesh(`bed_lantern_flame_${tag}`, new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
            flame.scale.set(0.85, 1.35, 0.85);
            flame.position.set(lanX, lanY - 0.056 * S, lanZ);

            animGroup.add(bracket, cap, base, glass, candle, flame);
        }
        lanternCapGeo.dispose();
        lanternBaseGeo.dispose();
    }

    // 9. SOCKETS & ANALYTICAL COLLIDERS
    addSocket('seat_point', animGroup, [0, L.mattressTopY, L.bedD * 0.24], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('tabletop_center', animGroup, [0, L.mattressTopY + 0.02 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });

    addCollider({
        name: 'col_bed_base', type: 'box', parentNode: animGroup,
        center: [0, L.mattressTopY * 0.5, 0],
        halfExtents: [L.bedW * 0.5, L.mattressTopY * 0.5, L.bedD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_bed_headboard', type: 'box', parentNode: animGroup,
        center: [0, L.headboardH * 0.5, -L.postZ],
        halfExtents: [L.bedW * 0.5, L.headboardH * 0.5, 0.08 * S],
        layer: 'prop'
    });
    addCollider({
        name: 'col_bed_canopy', type: 'box', parentNode: animGroup,
        center: [0, L.canopyY + L.corniceH * 0.5, 0],
        halfExtents: [L.bedW * 0.52, L.corniceH * 0.65, L.bedD * 0.52],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}