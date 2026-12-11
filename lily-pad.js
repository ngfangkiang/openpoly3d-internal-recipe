// Asset: lily_pad | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi pond lily pad cluster with upturned curled rim,
// sculpted radial veins, optional multi-tier lotus blossom, dew pearls, and translucent water ripples.

export const meta = {
    id: 'lily_pad',
    name: 'Stylized Pond Lily Pad',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floating_platform', 'pond_scatter', 'equippable_sockets', 'night_glow'],
    sceneTags: ['lily_pad', 'lotus', 'pond', 'water_plant', 'foliage', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_lotus', options: ['emerald_lotus', 'jade_blossom', 'autumn_pond'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padRadius: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        padCluster: { type: 'select', group: 'structure', default: 'trio', options: ['single', 'duo', 'trio'] },
        hasLotusAndDew: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Lotus Trio', values: { colorway: 'emerald_lotus', accentColor: '', padRadius: 0.56, padCluster: 'trio', hasLotusAndDew: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Young Pad', values: { colorway: 'jade_blossom', accentColor: '', padRadius: 0.42, padCluster: 'single', hasLotusAndDew: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Pond Cluster', values: { colorway: 'emerald_lotus', accentColor: '', padRadius: 0.72, padCluster: 'trio', hasLotusAndDew: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Glow Lotus', values: { colorway: 'jade_blossom', accentColor: '#00E5FF', padRadius: 0.56, padCluster: 'duo', hasLotusAndDew: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Pond Duo', values: { colorway: 'autumn_pond', accentColor: '#FF9E2C', padRadius: 0.62, padCluster: 'duo', hasLotusAndDew: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pond_wooden_bridge', 'stylized_cattail_reeds', 'mossy_stepping_stones', 'garden_stone_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_lotus', 'jade_blossom', 'autumn_pond'], 'emerald_lotus');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padRadius = clamp(options.padRadius, 0.42, 0.72, 0.56);
    const padCluster = pick(options.padCluster, ['single', 'duo', 'trio'], 'trio');
    const hasLotusAndDew = options.hasLotusAndDew !== undefined ? Boolean(options.hasLotusAndDew) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, padRadius, padCluster, hasLotusAndDew, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_lotus: {
            padTop: '#4EA346', padRim: '#347A38', vein: '#7ED05C', stem: '#395730',
            petalOuter: '#F28AA8', petalInner: '#FFBED0', glow: '#FFBE3B', water: '#46B6C2', foam: '#C0F0F6'
        },
        jade_blossom: {
            padTop: '#3C9668', padRim: '#286E4E', vein: '#72CC92', stem: '#2D4D3E',
            petalOuter: '#F2E4D4', petalInner: '#FFF8EE', glow: '#64E8FF', water: '#3BA6B8', foam: '#C8F4FA'
        },
        autumn_pond: {
            padTop: '#8CA03C', padRim: '#A85E32', vein: '#C8B84E', stem: '#52482C',
            petalOuter: '#EB9254', petalInner: '#FFC484', glow: '#FF9E2C', water: '#4E949E', foam: '#D0ECEC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_lotus;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rMainVal = padRadius * S;
    const waterScale = padCluster === 'trio' ? 1.66 : (padCluster === 'duo' ? 1.56 : 1.22);
    const waterHVal = 0.018 * S;
    const padThickVal = 0.036 * S;
    const padBaseYVal = waterHVal - 0.004 * S;
    const padTopYVal = padBaseYVal + padThickVal + 0.008 * S;

    const L = strictLayout({
        S,
        rMain: rMainVal,
        rSubA: rMainVal * 0.56,
        rSubB: rMainVal * 0.42,
        rWater: rMainVal * waterScale,
        waterH: waterHVal,
        padThick: padThickVal,
        padBevel: 0.009 * S,
        padBaseY: padBaseYVal,
        padTopY: padTopYVal,
        notchAngleMain: 0.34,
        lotusX: -rMainVal * 0.22,
        lotusZ: -rMainVal * 0.18,
        subAX: -rMainVal * 0.86,
        subAZ: rMainVal * 0.62,
        subBX: rMainVal * 0.82,
        subBZ: -rMainVal * 0.52
    });

    const matPadTop = makeMat('mat_lily_pad_top', 'primary_surface', {
        color: pal.padTop, roughness: 0.44, metalness: 0.02, aoMode: 'warm', microKind: 'leather', normalScale: 0.22
    });
    const matPadRim = makeMat('mat_lily_pad_rim', 'secondary_trim', {
        color: pal.padRim, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matVein = makeMat('mat_lily_pad_vein', 'organic_skin', {
        color: pal.vein, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matStem = makeMat('mat_lily_pad_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.84, metalness: 0.02, microKind: 'bark', normalScale: 0.35
    });
    const matPetalOuter = makeMat('mat_lotus_petal_outer', 'cloth_accent', {
        color: pal.petalOuter, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
    });
    const matPetalInner = makeMat('mat_lotus_petal_inner', 'cloth_accent', {
        color: pal.petalInner, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matCoreGlow = makeMat('mat_lotus_stamen_core', 'emissive_core', {
        color: glowHex, roughness: 0.24, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matDew = makeMat('mat_lily_dew_glass', 'glass_clear', {
        color: '#DFF6FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.78, depthWrite: false, renderOrder: 4
    });
    const matWater = makeMat('mat_pond_water_disc', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.62, depthWrite: false, renderOrder: 2
    });
    const matRipple = makeMat('mat_pond_water_ripple', 'secondary_trim', {
        color: pal.foam, roughness: 0.16, metalness: 0.06
    });

    const hubDecalMat = makeCanvasDecal('mat_lily_vein_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
        const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.06, cx, cy, rMax);
        grad.addColorStop(0, 'rgba(215, 248, 155, 0.72)');
        grad.addColorStop(0.45, 'rgba(130, 212, 96, 0.36)');
        grad.addColorStop(1, 'rgba(78, 163, 70, 0.0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = 'rgba(220, 250, 168, 0.65)';
        ctx2d.lineCap = 'round';
        for (let i = 0; i < 9; i++) {
            const ang = (i / 9) * Math.PI * 2 + 0.18;
            ctx2d.lineWidth = w * 0.014;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            const mx = cx + Math.cos(ang) * rMax * 0.52;
            const my = cy + Math.sin(ang) * rMax * 0.52;
            const ex = cx + Math.cos(ang + 0.08) * rMax * 0.88;
            const ey = cy + Math.sin(ang + 0.08) * rMax * 0.88;
            ctx2d.quadraticCurveTo(mx, my, ex, ey);
            ctx2d.stroke();

            ctx2d.lineWidth = w * 0.008;
            for (const sgn of [-1, 1]) {
                ctx2d.beginPath();
                ctx2d.moveTo(mx, my);
                ctx2d.lineTo(
                    mx + Math.cos(ang + sgn * 0.42) * rMax * 0.28,
                    my + Math.sin(ang + sgn * 0.42) * rMax * 0.28
                );
                ctx2d.stroke();
            }
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.38, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_lotus;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lily_pad_top) matByName.mat_lily_pad_top.color.set(p.padTop);
        if (matByName.mat_lily_pad_rim) matByName.mat_lily_pad_rim.color.set(p.padRim);
        if (matByName.mat_lily_pad_vein) matByName.mat_lily_pad_vein.color.set(p.vein);
        if (matByName.mat_lily_pad_stem) matByName.mat_lily_pad_stem.color.set(p.stem);
        if (matByName.mat_lotus_petal_outer) matByName.mat_lotus_petal_outer.color.set(p.petalOuter);
        if (matByName.mat_lotus_petal_inner) matByName.mat_lotus_petal_inner.color.set(p.petalInner);
        if (matByName.mat_pond_water_disc) matByName.mat_pond_water_disc.color.set(p.water);
        if (matByName.mat_pond_water_ripple) matByName.mat_pond_water_ripple.color.set(p.foam);
        if (matByName.mat_lotus_stamen_core) {
            matByName.mat_lotus_stamen_core.color.set(g);
            setDayEmissive(matByName.mat_lotus_stamen_core, g, 0.18);
            setNightEmissive(matByName.mat_lotus_stamen_core, g, 1.55);
        }
    });

    const buildNotchedPadPts = (rPad, notchAng, notchHalfSpan, notchDepthRatio, segs, scallopAmp) => {
        const pts = [];
        const startAng = notchAng + notchHalfSpan;
        const endAng = notchAng + Math.PI * 2 - notchHalfSpan;
        for (let i = 0; i <= segs; i++) {
            const u = i / segs;
            const ang = startAng + u * (endAng - startAng);
            const edgeEase = Math.sin(u * Math.PI);
            const wave = 1 + scallopAmp * Math.sin(ang * 7 + 0.6) * edgeEase;
            const rCur = rPad * wave;
            pts.push([Math.sin(ang) * rCur, Math.cos(ang) * rCur]);
        }
        const tipR = rPad * (1 - notchDepthRatio);
        pts.push([Math.sin(notchAng) * tipR, Math.cos(notchAng) * tipR]);
        return pts;
    };

    const buildPadAssembly = (prefix, cx, cyBase, cz, rPad, thick, notchAng, veinCount, isHero) => {
        const padPts = buildNotchedPadPts(rPad, notchAng, 0.24, 0.56, isHero ? 26 : 18, 0.032);
        const bladeGeo = makeBeveledExtrude(padPts, thick, L.padBevel * (isHero ? 1.0 : 0.78), {
            axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2, smoothBevel: true
        });
        const blade = makeMesh(`${prefix}_blade`, bladeGeo, matPadTop);
        blade.position.set(cx, cyBase + thick * 0.5 + 0.008 * S, cz);
        blade.rotation.set((rand() - 0.5) * 0.04, 0, (rand() - 0.5) * 0.04);
        if (isHero) markNamedPart(blade);
        animGroup.add(blade);

        const underPts = buildNotchedPadPts(rPad * 0.86, notchAng, 0.28, 0.54, isHero ? 20 : 14, 0.02);
        const underThick = thick * 0.62;
        const underGeo = makeBeveledExtrude(underPts, underThick, L.padBevel * 0.6, {
            axis: 'y', cornerRadius: 0.01 * S, bevelSegments: 1, smoothBevel: true
        });
        const underMesh = makeMesh(`${prefix}_underside`, underGeo, matPadRim);
        underMesh.position.set(cx, cyBase + underThick * 0.5 - 0.002 * S, cz);
        animGroup.add(underMesh);

        const rimPts = [];
        const rimSegs = isHero ? 24 : 16;
        const startAng = notchAng + 0.26;
        const endAng = notchAng + Math.PI * 2 - 0.26;
        const topSurfaceY = cyBase + thick + 0.008 * S;
        for (let i = 0; i <= rimSegs; i++) {
            const u = i / rimSegs;
            const ang = startAng + u * (endAng - startAng);
            const edgeEase = Math.sin(u * Math.PI);
            const wave = 1 + 0.032 * Math.sin(ang * 7 + 0.6) * edgeEase;
            const rRim = rPad * wave - 0.008 * S;
            const liftY = topSurfaceY + (0.008 + 0.006 * edgeEase) * S;
            rimPts.push([cx + Math.sin(ang) * rRim, liftY, cz + Math.cos(ang) * rRim]);
        }
        const rLip = (isHero ? 0.015 : 0.011) * S;
        const rimGeo = makeTaperedTube(rimPts, [rLip * 0.65, rLip, rLip * 1.08, rLip, rLip * 0.65], rimSegs, 7);
        const rimMesh = makeMesh(`${prefix}_rim`, rimGeo, matPadRim);
        if (isHero) markNamedPart(rimMesh);
        animGroup.add(rimMesh);

        const hubY = topSurfaceY - 0.004 * S;
        const hubGeo = makeSmoothBlob((isHero ? 0.042 : 0.028) * S, {
            wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.15
        });
        const hub = makeMesh(`${prefix}_hub`, hubGeo, matVein);
        hub.position.set(cx, hubY + 0.006 * S, cz);
        animGroup.add(hub);

        for (let v = 0; v < veinCount; v++) {
            const frac = (v + 0.5) / veinCount;
            const ang = notchAng + 0.42 + frac * (Math.PI * 2 - 0.84);
            const lenV = rPad * (0.76 + (v % 2) * 0.07);
            const bend = (v % 2 === 0 ? 1 : -1) * 0.08;
            const p0 = [cx + Math.sin(ang) * 0.015 * S, topSurfaceY - 0.002 * S, cz + Math.cos(ang) * 0.015 * S];
            const p1 = [cx + Math.sin(ang + bend * 0.5) * lenV * 0.52, topSurfaceY + 0.003 * S, cz + Math.cos(ang + bend * 0.5) * lenV * 0.52];
            const p2 = [cx + Math.sin(ang + bend) * lenV, topSurfaceY + 0.001 * S, cz + Math.cos(ang + bend) * lenV];
            const rVeinBase = (isHero ? 0.012 : 0.0085) * S;
            const vGeo = makeTaperedTube([p0, p1, p2], [rVeinBase, rVeinBase * 0.72, rVeinBase * 0.35], 8, 6);
            animGroup.add(makeMesh(`${prefix}_vein_${v + 1}`, vGeo, matVein));
        }

        const stemPts = [
            [cx, cyBase + 0.012 * S, cz],
            [cx + 0.018 * S, cyBase * 0.52, cz - 0.014 * S],
            [cx + 0.012 * S, 0.004 * S, cz - 0.010 * S]
        ];
        const rStem = (isHero ? 0.026 : 0.018) * S;
        const stemMesh = makeMesh(`${prefix}_root_stem`, makeTaperedTube(stemPts, [rStem * 1.15, rStem, rStem * 0.85], 8, 8), matStem);
        animGroup.add(stemMesh);

        return { blade, topSurfaceY };
    };

    const mainPad = buildPadAssembly('lily_pad_main', 0, L.padBaseY, 0, L.rMain, L.padThick, L.notchAngleMain, 7, true);

    const collarPts = [
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.010 * S], [0.042 * S, 0.022 * S], [0, 0.024 * S]
    ];
    const rootCollar = makeMesh('lily_pad_root_collar', makeLatheProfile(collarPts, 14), matStem);
    rootCollar.position.set(0.012 * S, 0, -0.010 * S);
    animGroup.add(rootCollar);

    const waterPts = [
        [0, 0.001 * S],
        [L.rWater * 0.94, 0.001 * S],
        [L.rWater, 0.007 * S],
        [L.rWater * 0.98, L.waterH],
        [L.rWater * 0.65, L.waterH + 0.002 * S],
        [0, L.waterH + 0.001 * S]
    ];
    const waterDisc = markNamedPart(makeMesh('pond_water_disc', makeLatheProfile(waterPts, 28), matWater, false));
    waterDisc.position.set(0, 0, 0);
    animGroup.add(waterDisc);

    for (const [ri, rFrac, rTube] of [[1, 0.84, 0.008 * S], [2, 0.96, 0.006 * S]]) {
        const ringPts = [];
        const rLoop = L.rWater * rFrac;
        for (let k = 0; k < 24; k++) {
            const a = (k / 24) * Math.PI * 2;
            const wobble = 1 + 0.016 * Math.sin(a * 5 + ri);
            ringPts.push([Math.sin(a) * rLoop * wobble, L.waterH - 0.002 * S, Math.cos(a) * rLoop * wobble]);
        }
        const ringGeo = makeTaperedTube(ringPts, rTube, 28, 6, { closed: true });
        animGroup.add(makeMesh(`pond_ripple_ring_${ri}`, ringGeo, matRipple, false));
    }

    const shootBaseX = L.rMain * 0.34;
    const shootBaseZ = L.rMain * 0.24;
    const shootPts = [
        [shootBaseX * 0.55, 0.006 * S, shootBaseZ * 0.55],
        [shootBaseX * 0.92, L.padTopY + 0.045 * S, shootBaseZ * 0.95],
        [shootBaseX * 1.18, L.padTopY + 0.135 * S, shootBaseZ * 1.12]
    ];
    const shootStem = markNamedPart(makeMesh('lily_shoot_stem', makeTaperedTube(shootPts, [0.015 * S, 0.012 * S, 0.009 * S], 10, 7), matStem));
    animGroup.add(shootStem);

    const budPts = [
        [0, 0], [0.022 * S, 0.016 * S], [0.032 * S, 0.048 * S], [0.022 * S, 0.088 * S], [0.006 * S, 0.118 * S], [0, 0.126 * S]
    ];
    const shootBud = markNamedPart(makeMesh('lily_shoot_bud', makeLatheProfile(budPts, 12), matPetalOuter));
    shootBud.position.set(shootBaseX * 1.16, L.padTopY + 0.125 * S, shootBaseZ * 1.10);
    shootBud.rotation.set(0.32, 0.25, -0.36);
    animGroup.add(shootBud);

    mountSurfaceDecal('lily_pad_hub_decal', mainPad.blade, hubDecalMat, [L.rMain * 0.92, L.rMain * 0.92], {
        face: '+y', shape: 'circle', offsetUV: [-L.rMain * 0.08, L.rMain * 0.14], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (padCluster === 'duo' || padCluster === 'trio') {
        buildPadAssembly('lily_pad_sub_a', L.subAX, L.padBaseY - 0.005 * S, L.subAZ, L.rSubA, L.padThick * 0.84, -1.95, 4, false);
    }
    if (padCluster === 'trio') {
        buildPadAssembly('lily_pad_sub_b', L.subBX, L.padBaseY + 0.006 * S, L.subBZ, L.rSubB, L.padThick * 0.78, 2.25, 3, false);
    }

    if (hasLotusAndDew) {
        const lotusY = L.padTopY - 0.006 * S;
        const calyxPts = [
            [0, 0], [0.056 * S, 0.006 * S], [0.072 * S, 0.024 * S], [0.058 * S, 0.038 * S], [0, 0.034 * S]
        ];
        const calyx = markNamedPart(makeMesh('lotus_calyx', makeLatheProfile(calyxPts, 12), matPadRim));
        calyx.position.set(L.lotusX, lotusY, L.lotusZ);
        animGroup.add(calyx);

        const outerPetalGeo = makeCurvedPatch(0.105 * S, 0.165 * S, 0.014 * S, 2.4, 1.5, { segX: 6, segY: 6, oval: 0.88 });
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + 0.15;
            const petal = makeMesh(`lotus_petal_outer_${i + 1}`, outerPetalGeo, matPetalOuter);
            petal.position.set(
                L.lotusX + Math.sin(ang) * 0.088 * S,
                lotusY + 0.058 * S,
                L.lotusZ + Math.cos(ang) * 0.088 * S
            );
            petal.rotation.set(0, ang, 0);
            petal.rotateX(0.92);
            if (i === 0) markNamedPart(petal);
            animGroup.add(petal);
        }
        outerPetalGeo.dispose();

        const innerPetalGeo = makeCurvedPatch(0.082 * S, 0.138 * S, 0.012 * S, 2.8, 1.8, { segX: 6, segY: 6, oval: 0.90 });
        for (let i = 0; i < 6; i++) {
            const ang = ((i + 0.5) / 6) * Math.PI * 2 + 0.15;
            const petal = makeMesh(`lotus_petal_inner_${i + 1}`, innerPetalGeo, matPetalInner);
            petal.position.set(
                L.lotusX + Math.sin(ang) * 0.052 * S,
                lotusY + 0.078 * S,
                L.lotusZ + Math.cos(ang) * 0.052 * S
            );
            petal.rotation.set(0, ang, 0);
            petal.rotateX(0.46);
            animGroup.add(petal);
        }
        innerPetalGeo.dispose();

        const corePts = [
            [0, 0], [0.044 * S, 0.008 * S], [0.052 * S, 0.036 * S], [0.038 * S, 0.062 * S], [0.016 * S, 0.072 * S], [0, 0.074 * S]
        ];
        const stamenCore = markNamedPart(makeMesh('lotus_stamen_core', makeLatheProfile(corePts, 14), matCoreGlow));
        stamenCore.position.set(L.lotusX, lotusY + 0.022 * S, L.lotusZ);
        animGroup.add(stamenCore);

        const tipGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.25 });
        for (let k = 0; k < 5; k++) {
            const a = (k / 5) * Math.PI * 2;
            const tip = makeMesh(`lotus_stamen_tip_${k + 1}`, tipGeo, matCoreGlow);
            tip.position.set(
                L.lotusX + Math.sin(a) * 0.032 * S,
                lotusY + 0.092 * S,
                L.lotusZ + Math.cos(a) * 0.032 * S
            );
            animGroup.add(tip);
        }
        tipGeo.dispose();

        const dewSpecs = [
            [L.rMain * 0.36, -L.rMain * 0.22, 0.024 * S],
            [L.rMain * 0.14, -L.rMain * 0.46, 0.018 * S],
            [-L.rMain * 0.44, L.rMain * 0.24, 0.016 * S]
        ];
        for (let d = 0; d < dewSpecs.length; d++) {
            const [dx, dz, rDew] = dewSpecs[d];
            const dewGeo = makeSmoothBlob(rDew, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.12, scaleY: 0.68, scaleZ: 1.08 });
            const dew = makeMesh(`pad_dew_drop_${d + 1}`, dewGeo, matDew, false);
            dew.position.set(dx, L.padTopY + rDew * 0.42, dz);
            if (d === 0) markNamedPart(dew);
            animGroup.add(dew);
        }
    }

    addSocket('top_stack', animGroup, [L.rMain * 0.12, L.padTopY, L.rMain * 0.06], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('front_entry', animGroup, [0, L.padTopY, L.rMain * 0.92], [0, 0, 0], {
        accepts: ['character_foot_ik', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_lily_pad_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}