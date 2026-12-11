// Asset: tumbleweed | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'tumbleweed',
    name: 'Desert Tumbleweed',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'desert_foliage', 'night_glow_accents'],
    sceneTags: ['tumbleweed', 'desert', 'arid', 'bush', 'scatter', 'wild_west', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_bleached', options: ['sun_bleached', 'red_mesa', 'sage_dusk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        branchDensity: { type: 'number', group: 'structure', default: 10, min: 8, max: 14, step: 2 },
        hasDesertDebris: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 }
    },
    presets: {
        default_hero: { label: 'Sun-Bleached Tumbleweed', values: { colorway: 'sun_bleached', accentColor: '', branchDensity: 10, hasDesertDebris: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dry Scrub Roller', values: { colorway: 'sun_bleached', accentColor: '', branchDensity: 8, hasDesertDebris: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Giant Mesa Bramble', values: { colorway: 'red_mesa', accentColor: '', branchDensity: 14, hasDesertDebris: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Dusk Ember Thistle', values: { colorway: 'sage_dusk', accentColor: '#FF9E2C', branchDensity: 12, hasDesertDebris: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Tangled Crown', values: { colorway: 'red_mesa', accentColor: '#E07A5F', branchDensity: 14, hasDesertDebris: false, nightMode: false, scale: 1.15 } }
    },
    relatedAssets: ['saguaro_cactus', 'desert_sandstone_arch', 'frontier_wooden_signpost', 'arid_skull_scatter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeTaperedTube, makeSmoothBlob,
        makeSubdividedSheet, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_bleached', 'red_mesa', 'sage_dusk'], 'sun_bleached');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const branchDensity = clampInt(options.branchDensity, 8, 14, 10);
    const hasDesertDebris = options.hasDesertDebris !== undefined ? Boolean(options.hasDesertDebris) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, branchDensity, hasDesertDebris, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sun_bleached: { bark: '#8E6A46', twig: '#C7A678', burr: '#B07D48', cloth: '#C93B4B', brass: '#D4A24C', glow: '#FF9E2C' },
        red_mesa: { bark: '#7D4E38', twig: '#B87B56', burr: '#9A5B3E', cloth: '#2F6FD6', brass: '#D4A24C', glow: '#FF7E3B' },
        sage_dusk: { bark: '#6E6956', twig: '#9E9B84', burr: '#877B5D', cloth: '#B85C38', brass: '#C9A45C', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_bleached;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        branchDensity,
        rOuter: 0.44 * S,
        rCore: 0.11 * S,
        centerY: 0.44 * S,
        rRibBase: 0.030 * S,
        rRibMid: 0.020 * S,
        rRibTip: 0.011 * S,
        rTwig: 0.014 * S,
        rSnagBase: 0.018 * S,
        rSnagTip: 0.007 * S,
        rBurr: 0.042 * S,
        rBead: 0.016 * S,
        rButton: 0.024 * S,
        clothW: 0.24 * S,
        clothH: 0.26 * S
    });

    const matBark = makeMat('mat_tumble_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTwig = makeMat('mat_tumble_twig', 'secondary_trim', {
        color: pal.twig, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matBurr = makeMat('mat_tumble_burr', 'primary_surface', {
        color: pal.burr, roughness: 0.64, metalness: 0.03, microKind: 'cork'
    });
    const matCloth = makeMat('mat_tumble_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_tumble_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSpore = makeMat('mat_tumble_spore', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_bleached;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tumble_bark) matByName.mat_tumble_bark.color.set(p.bark);
        if (matByName.mat_tumble_twig) matByName.mat_tumble_twig.color.set(p.twig);
        if (matByName.mat_tumble_burr) matByName.mat_tumble_burr.color.set(p.burr);
        if (matByName.mat_tumble_cloth) matByName.mat_tumble_cloth.color.set(p.cloth);
        if (matByName.mat_tumble_brass) matByName.mat_tumble_brass.color.set(p.brass);
        if (matByName.mat_tumble_spore) {
            matByName.mat_tumble_spore.color.set(g);
            setDayEmissive(matByName.mat_tumble_spore, g, 0.18);
            setNightEmissive(matByName.mat_tumble_spore, g, 1.45);
        }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: L.rCore },
        { op: 'add', a: [-0.07 * S, -0.05 * S, 0.02 * S], b: [0.08 * S, 0.06 * S, -0.03 * S], r: L.rCore * 0.62 },
        { op: 'add', a: [0.03 * S, -0.07 * S, -0.05 * S], b: [-0.04 * S, 0.07 * S, 0.06 * S], r: L.rCore * 0.56 },
        { op: 'add', pos: [0.05 * S, 0.02 * S, 0.06 * S], r: L.rCore * 0.52 },
        { op: 'sub', pos: [-0.04 * S, 0.05 * S, 0.07 * S], r: L.rCore * 0.36 }
    ], { resolution: lodSeg(18, 12), blend: 0.045 * S, noiseAmp: 0.014 * S, noiseFreq: 6.5, creaseAO: 0.24 }));
    const coreKnot = markNamedPart(makeMesh('tumble_core_knot', coreGeo, matBark));
    coreKnot.position.set(0, L.centerY, 0);
    animGroup.add(coreKnot);

    const goldenAngle = 2.399963229728653;
    const ribAnchors = [];
    const ribTubSeg = lodSeg(14, 8);
    const ribRadSeg = lodSeg(6, 5);

    for (let i = 0; i < L.branchDensity; i++) {
        const u = (i + 0.5) / L.branchDensity;
        const baseAz = i * goldenAngle + (rand() - 0.5) * 0.25;
        const baseTilt = (u - 0.5) * 1.45 + (rand() - 0.5) * 0.22;
        const shellR = L.rOuter * (0.86 + rand() * 0.16);
        const sweepDir = i % 2 === 0 ? 1 : -1;
        const pts = [];
        const radii = [];
        const steps = 7;

        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const radialEnv = Math.sin(t * Math.PI * 0.92);
            const rCurr = k === 0 ? L.rCore * 0.35 : shellR * (0.34 + 0.66 * Math.pow(radialEnv, 0.65));
            const az = baseAz + sweepDir * t * 2.75 + Math.sin(t * 6.28 + i) * 0.14;
            const el = baseTilt * Math.cos(t * 2.15) + Math.sin(t * 3.14 + i * 0.7) * 0.68;
            const cosEl = Math.cos(el);
            const px = Math.cos(az) * cosEl * rCurr;
            const py = L.centerY + Math.sin(el) * rCurr * 0.94;
            const pz = Math.sin(az) * cosEl * rCurr;
            pts.push([px, py, pz]);
            const rRad = t < 0.45
                ? L.rRibBase + (L.rRibMid - L.rRibBase) * (t / 0.45)
                : L.rRibMid + (L.rRibTip - L.rRibMid) * ((t - 0.45) / 0.55);
            radii.push(rRad);
        }

        const ribGeo = makeTaperedTube(pts, radii, ribTubSeg, ribRadSeg, { profile: 'round', capEnds: true });
        const ribMat = i % 3 === 0 ? matTwig : matBark;
        const ribMesh = makeMesh(`tumble_rib_${i + 1}`, ribGeo, ribMat);
        if (i < 4) markNamedPart(ribMesh);
        animGroup.add(ribMesh);

        ribAnchors.push({
            mid: pts[3],
            outer: pts[4],
            tail: pts[5],
            dir: [pts[4][0], pts[4][1] - L.centerY, pts[4][2]]
        });
    }

    const twigTubSeg = lodSeg(10, 6);
    const twigRadSeg = lodSeg(5, 4);
    for (let i = 0; i < L.branchDensity; i++) {
        const aObj = ribAnchors[i];
        const bObj = ribAnchors[(i + 2) % L.branchDensity];
        const pA = i % 2 === 0 ? aObj.mid : aObj.outer;
        const pB = i % 2 === 0 ? bObj.outer : bObj.tail;
        const mx = (pA[0] + pB[0]) * 0.5;
        const my = (pA[1] + pB[1]) * 0.5;
        const mz = (pA[2] + pB[2]) * 0.5;
        const dx = mx, dy = my - L.centerY, dz = mz;
        const mLen = Math.hypot(dx, dy, dz) || 0.001;
        const pushR = L.rOuter * (0.90 + rand() * 0.14);
        const pMid = [
            (dx / mLen) * pushR + (rand() - 0.5) * 0.04 * S,
            L.centerY + (dy / mLen) * pushR * 0.94 + (rand() - 0.5) * 0.04 * S,
            (dz / mLen) * pushR + (rand() - 0.5) * 0.04 * S
        ];
        const pQ1 = [
            pA[0] * 0.55 + pMid[0] * 0.45,
            pA[1] * 0.55 + pMid[1] * 0.45 + 0.02 * S,
            pA[2] * 0.55 + pMid[2] * 0.45
        ];
        const pQ3 = [
            pB[0] * 0.55 + pMid[0] * 0.45,
            pB[1] * 0.55 + pMid[1] * 0.45 - 0.02 * S,
            pB[2] * 0.55 + pMid[2] * 0.45
        ];
        const twigGeo = makeTaperedTube(
            [pA, pQ1, pMid, pQ3, pB],
            [L.rTwig * 0.85, L.rTwig, L.rTwig * 0.95, L.rTwig * 0.85, L.rTwig * 0.72],
            twigTubSeg, twigRadSeg, { profile: 'round', capEnds: true }
        );
        const twigMesh = makeMesh(`tumble_cross_twig_${i + 1}`, twigGeo, i % 2 === 0 ? matTwig : matBark);
        if (i < 2) markNamedPart(twigMesh);
        animGroup.add(twigMesh);
    }

    const snagCount = 6;
    for (let s = 0; s < snagCount; s++) {
        const anchor = ribAnchors[(s * 2) % ribAnchors.length];
        const p0 = anchor.outer;
        const vx = p0[0], vy = p0[1] - L.centerY, vz = p0[2];
        const vLen = Math.hypot(vx, vy, vz) || 0.001;
        const nx = vx / vLen, ny = vy / vLen, nz = vz / vLen;
        const snagLen = (0.12 + rand() * 0.06) * S;
        const pStart = [p0[0] - nx * 0.02 * S, p0[1] - ny * 0.02 * S, p0[2] - nz * 0.02 * S];
        const pMid = [
            p0[0] + nx * snagLen * 0.55 + (rand() - 0.5) * 0.04 * S,
            p0[1] + ny * snagLen * 0.55 + 0.02 * S,
            p0[2] + nz * snagLen * 0.55 + (rand() - 0.5) * 0.04 * S
        ];
        const pTip = [
            p0[0] + nx * snagLen + (rand() - 0.5) * 0.06 * S,
            p0[1] + ny * snagLen + 0.03 * S,
            p0[2] + nz * snagLen + (rand() - 0.5) * 0.06 * S
        ];
        const snagGeo = makeTaperedTube(
            [pStart, pMid, pTip],
            [L.rSnagBase, L.rSnagBase * 0.7, L.rSnagTip],
            lodSeg(8, 5), lodSeg(5, 4), { profile: 'round', capEnds: true }
        );
        const snagMesh = makeMesh(`tumble_snag_${s + 1}`, snagGeo, s % 2 === 0 ? matTwig : matBark);
        if (s < 2) markNamedPart(snagMesh);
        animGroup.add(snagMesh);
    }

    const burrGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rBurr, {
        wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.18, freq: 3.2, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.08
    }));
    const burrCount = hasDesertDebris ? 9 : 6;
    for (let b = 0; b < burrCount; b++) {
        const anchor = ribAnchors[b % ribAnchors.length];
        const p = b % 2 === 0 ? anchor.mid : anchor.tail;
        const burr = makeMesh(`tumble_seed_burr_${b + 1}`, burrGeo, matBurr);
        burr.position.set(p[0], p[1], p[2]);
        burr.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI * 2, (rand() - 0.5) * 0.6);
        if (b < 2) markNamedPart(burr);
        animGroup.add(burr);
    }
    burrGeo.dispose();

    const beadGeo = makeSmoothBlob(L.rBead, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    for (let g = 0; g < 6; g++) {
        const anchor = ribAnchors[(g * 2 + 1) % ribAnchors.length];
        const p = anchor.mid;
        const vx = p[0], vy = p[1] - L.centerY, vz = p[2];
        const vLen = Math.hypot(vx, vy, vz) || 0.001;
        const bead = makeMesh(`tumble_resin_bead_${g + 1}`, beadGeo, matSpore, false);
        bead.position.set(p[0] + (vx / vLen) * 0.014 * S, p[1] + (vy / vLen) * 0.014 * S, p[2] + (vz / vLen) * 0.014 * S);
        if (g === 0) markNamedPart(bead);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    if (hasDesertDebris) {
        const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, 0.012 * S, {
            segX: 8, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.12,
            curveZ: 0.045 * S, wrapCurvX: 1.4, pleatAmp: 0.016 * S, pleatCount: 2, centered: true
        });
        const bandana = markNamedPart(makeMesh('tumble_snagged_bandana', clothGeo, matCloth));
        const anchorPt = ribAnchors[0].outer;
        const ax = anchorPt[0], ay = anchorPt[1] - L.centerY, az = anchorPt[2];
        const aLen = Math.hypot(ax, ay, az) || 0.001;
        const clothR = L.rOuter * 0.94;
        const cx = (ax / aLen) * clothR * 0.55 + 0.22 * S;
        const cy = L.centerY + 0.14 * S;
        const cz = (az / aLen) * clothR * 0.45 + 0.24 * S;
        bandana.position.set(cx, cy, cz);
        bandana.rotation.set(-0.24, 0.56, -0.34);
        animGroup.add(bandana);

        const btnGeo = makeLatheProfile([
            [0, -0.006 * S], [L.rButton * 0.88, -0.006 * S], [L.rButton, 0],
            [L.rButton * 0.92, 0.009 * S], [L.rButton * 0.45, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(12, 8));
        const btn = markNamedPart(makeMesh('tumble_brass_button', btnGeo, matBrass));
        btn.position.set(0.01 * S, L.clothH * 0.24, 0.014 * S);
        btn.rotation.x = Math.PI * 0.5;
        bandana.add(btn);

        const sunburstMat = makeCanvasDecal('mat_tumble_bandana_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.cloth, primaryColor: '#FFF6E5', accentColor: pal.brass, transparentBg: true
            });
        }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04 });
        bandana.updateMatrixWorld(true);
        mountSurfaceDecal('tumble_bandana_motif', bandana, sunburstMat, [L.clothW * 0.62, L.clothW * 0.62], {
            face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: bandana
        });
    }

    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.rOuter * 2.0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_tumbleweed_sphere', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}