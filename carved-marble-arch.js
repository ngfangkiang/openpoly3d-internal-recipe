// Asset: carved_marble_arch | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Classical carved Greco-Roman triumphal marble arch with fluted columns, vaulted spandrel, frieze plaques, and optional pediment & braziers.

export const meta = {
    id: 'carved_marble_arch',
    name: 'Carved Marble Arch',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkthrough_arch', 'monumental_gateway', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['arch', 'marble', 'greco_roman', 'monument', 'gateway', 'classical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_gold', options: ['carrara_gold', 'pentelic_bronze', 'verde_imperial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.8, step: 0.2 },
        hasPedimentAndBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carrara Triumphal Arch', values: { colorway: 'carrara_gold', accentColor: '', archSpan: 2.2, hasPedimentAndBraziers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Marble Gate', values: { colorway: 'pentelic_bronze', accentColor: '', archSpan: 1.8, hasPedimentAndBraziers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Forum Arch', values: { colorway: 'verde_imperial', accentColor: '', archSpan: 2.8, hasPedimentAndBraziers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Procession Arch', values: { colorway: 'carrara_gold', accentColor: '#FF9E2C', archSpan: 2.4, hasPedimentAndBraziers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Attic Archway', values: { colorway: 'pentelic_bronze', accentColor: '#FF9E2C', archSpan: 2.6, hasPedimentAndBraziers: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['greco_roman_colonnade', 'marble_amphora_pedestal', 'laurel_brazier_stand', 'classical_temple_pavilion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_gold', 'pentelic_bronze', 'verde_imperial'], 'carrara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 1.8, 2.8, 2.2);
    const hasPedimentAndBraziers = options.hasPedimentAndBraziers !== undefined ? Boolean(options.hasPedimentAndBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasPedimentAndBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_gold: { marble: '#F3EFE6', trim: '#E5DCCB', plinth: '#C8BFA8', bronze: '#D4A24C', foliage: '#3B7A4B', glow: '#FF9E2C', plaqueBg: '#DED3BC' },
        pentelic_bronze: { marble: '#ECE1CE', trim: '#D9C7AB', plinth: '#B5A38A', bronze: '#B67B3E', foliage: '#4A7C44', glow: '#FF8C2A', plaqueBg: '#CEB999' },
        verde_imperial: { marble: '#EBF0EC', trim: '#B8C9BC', plinth: '#7C8E82', bronze: '#DFB158', foliage: '#2E6A46', glow: '#FFB838', plaqueBg: '#A6B9AC' }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanS = archSpan * S;
    const spanHalfS = spanS * 0.5;
    const pierWS = 1.18 * S;
    const pierDS = 1.46 * S;
    const totalWS = spanS + pierWS * 2;
    const plinthHS = 0.22 * S;
    const stepHS = 0.14 * S;
    const baseYS = plinthHS + stepHS - 0.02 * S;
    const pedHS = 0.58 * S;
    const pedCapHS = 0.12 * S;
    const shaftHS = 2.08 * S;
    const impostHS = 0.16 * S;
    const springYS = baseYS + pedHS + pedCapHS + shaftHS + impostHS - 0.06 * S;
    const archBlockHS = spanHalfS + 0.44 * S;
    const archTopYS = springYS + archBlockHS - 0.02 * S;
    const architraveHS = 0.20 * S;
    const friezeHS = 0.44 * S;
    const corniceHS = 0.20 * S;
    const atticHS = 0.24 * S;
    const pedGableHS = 0.92 * S;
    const roofMountYS = archTopYS + architraveHS + friezeHS + corniceHS + (hasPedimentAndBraziers ? pedGableHS + 0.26 * S : atticHS + 0.06 * S);

    const L = strictLayout({
        S,
        span: spanS,
        spanHalf: spanHalfS,
        pierW: pierWS,
        pierD: pierDS,
        pierCenterX: spanHalfS + pierWS * 0.5,
        totalW: totalWS,
        plinthW: totalWS + 1.16 * S,
        plinthH: plinthHS,
        plinthD: pierDS + 1.56 * S,
        stepH: stepHS,
        baseY: baseYS,
        pedH: pedHS,
        pedCapH: pedCapHS,
        shaftH: shaftHS,
        impostH: impostHS,
        springY: springYS,
        archD: pierDS - 0.12 * S,
        archBlockH: archBlockHS,
        archTopY: archTopYS,
        architraveH: architraveHS,
        friezeH: friezeHS,
        corniceH: corniceHS,
        atticH: atticHS,
        pedGableH: pedGableHS,
        roofMountY: roofMountYS,
        smooth: roleProfile.smoothness || 2.4
    });

    const matMarble = makeMat('mat_arch_marble', 'stone_mineral', { color: pal.marble, roughness: 0.52, metalness: 0.04, microKind: 'stone', weathering: 'subtle' });
    const matTrim = makeMat('mat_arch_marble_trim', 'secondary_trim', { color: pal.trim, roughness: 0.62, metalness: 0.03, microKind: 'stone', weathering: 'subtle' });
    const matPlinth = makeMat('mat_arch_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle' });
    const matBronze = makeMat('mat_arch_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matFoliage = makeMat('mat_arch_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.76, metalness: 0.02 });
    const matGlow = makeMat('mat_arch_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_marble) matByName.mat_arch_marble.color.set(p.marble);
        if (matByName.mat_arch_marble_trim) matByName.mat_arch_marble_trim.color.set(p.trim);
        if (matByName.mat_arch_plinth) matByName.mat_arch_plinth.color.set(p.plinth);
        if (matByName.mat_arch_bronze) matByName.mat_arch_bronze.color.set(p.bronze);
        if (matByName.mat_arch_foliage) matByName.mat_arch_foliage.color.set(p.foliage);
        if (matByName.mat_arch_ember) {
            matByName.mat_arch_ember.color.set(g);
            setDayEmissive(matByName.mat_arch_ember, g, 0.24);
            setNightEmissive(matByName.mat_arch_ember, g, 1.65);
        }
    });

    const plinthBase = markNamedPart(makeMesh('arch_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, L.smooth), matPlinth));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthStep = markNamedPart(makeMesh('arch_plinth_step', makeRoundedBox(L.plinthW - 0.34 * S, L.stepH, L.plinthD - 0.34 * S, 0.05 * S, 2, L.smooth), matTrim));
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthStep);

    const flagGeo = makeRoundedBox(L.span * 0.86, 0.045 * S, 0.64 * S, 0.016 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const zPos = (i - 1) * 0.72 * S;
        const flag = makeMesh(`arch_walkway_flagstone_${i + 1}`, flagGeo, matMarble);
        flag.position.set((rand() - 0.5) * 0.03 * S, L.baseY + 0.012 * S, zPos);
        flag.rotation.y = (rand() - 0.5) * 0.025;
        animGroup.add(flag);
    }
    flagGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.16 * S, L.pedH, L.pierD + 0.16 * S, 0.045 * S, 2, L.smooth, 0.94));
    const pedCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.26 * S, L.pedCapH, L.pierD + 0.26 * S, 0.032 * S, 2, L.smooth));
    const shaftGeo = makeRoundedBox(L.pierW, L.shaftH, L.pierD, 0.045 * S, 2, L.smooth, 0.96);
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.24 * S, L.impostH, L.pierD + 0.24 * S, 0.035 * S, 2, L.smooth));
    const nicheGeo = makeRecessedPanel(L.pierW * 0.54, L.shaftH * 0.68, 0.16 * S, 0.075 * S, 0.10 * S, 0.018 * S);

    const rCol = 0.145 * S;
    const colH = L.shaftH - 0.04 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [rCol * 1.48, 0], [rCol * 1.48, 0.09 * S],
        [rCol * 1.24, 0.14 * S], [rCol * 1.06, 0.22 * S],
        [rCol * 1.02, colH * 0.38], [rCol * 0.92, colH * 0.80],
        [rCol * 0.88, colH - 0.22 * S], [rCol * 1.18, colH - 0.14 * S],
        [rCol * 1.38, colH - 0.07 * S], [rCol * 1.42, colH], [0, colH]
    ], 14);

    const pierNodesL = [];
    const pierNodesR = [];
    const pierBaseY = L.baseY - 0.015 * S;
    const pedCapY = pierBaseY + L.pedH + L.pedCapH * 0.5 - 0.02 * S;
    const shaftY = pierBaseY + L.pedH + L.pedCapH + L.shaftH * 0.5 - 0.04 * S;
    const impostY = pierBaseY + L.pedH + L.pedCapH + L.shaftH + L.impostH * 0.5 - 0.06 * S;
    const colBaseY = pierBaseY + L.pedH + L.pedCapH - 0.02 * S;

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const px = sx * L.pierCenterX;
        const ped = markNamedPart(makeMesh(`pier_pedestal_${side}`, pedGeo, matTrim));
        ped.position.set(px, pierBaseY + L.pedH * 0.5, 0);
        const pedCap = makeMesh(`pier_pedestal_cap_${side}`, pedCapGeo, matMarble);
        pedCap.position.set(px, pedCapY, 0);
        const shaft = markNamedPart(makeMesh(`pier_shaft_${side}`, shaftGeo, matMarble));
        shaft.position.set(px, shaftY, 0);
        const impost = markNamedPart(makeMesh(`pier_impost_${side}`, impostGeo, matTrim));
        impost.position.set(px, impostY, 0);
        animGroup.add(ped, pedCap, shaft, impost);
        if (side === 'l') pierNodesL.push(ped, shaft, impost);
        else pierNodesR.push(ped, shaft, impost);

        for (const [faceTag, sz] of [['f', 1], ['b', -1]]) {
            const niche = makeMesh(`pier_niche_${side}_${faceTag}`, nicheGeo, matTrim);
            niche.position.set(px, shaftY, sz * (L.pierD * 0.5 + 0.02 * S));
            if (sz < 0) niche.rotation.y = Math.PI;
            animGroup.add(niche);

            for (const [cTag, cxOff] of [['out', sx * (L.pierW * 0.43)], ['in', -sx * (L.pierW * 0.43)]]) {
                const col = makeMesh(`pier_col_${side}_${faceTag}_${cTag}`, colGeo, matMarble);
                col.position.set(px + cxOff, colBaseY, sz * (L.pierD * 0.46));
                animGroup.add(col);
            }
        }
    }
    pedGeo.dispose(); pedCapGeo.dispose(); shaftGeo.dispose(); impostGeo.dispose(); nicheGeo.dispose(); colGeo.dispose();

    const spandrelPts = [
        [-L.totalW * 0.5, 0],
        [-L.totalW * 0.5, L.archBlockH],
        [L.totalW * 0.5, L.archBlockH],
        [L.totalW * 0.5, 0]
    ];
    const arcSteps = 16;
    for (let i = 0; i <= arcSteps; i++) {
        const ang = (i / arcSteps) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.spanHalf, Math.sin(ang) * L.spanHalf]);
    }
    const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spandrelPts, L.archD, 0.028 * S, { axis: 'z', cornerRadius: 0.015 * S }));
    const spandrelMesh = markNamedPart(makeMesh('arch_spandrel_vault', spandrelGeo, matMarble));
    spandrelMesh.position.set(0, L.springY, 0);
    animGroup.add(spandrelMesh);

    const archivoltPts = [];
    const rArchivolt = L.spanHalf + 0.075 * S;
    for (let i = 0; i <= 14; i++) {
        const ang = (i / 14) * Math.PI;
        archivoltPts.push([Math.cos(ang) * rArchivolt, Math.sin(ang) * rArchivolt, 0]);
    }
    const archivoltGeo = makeTaperedTube(archivoltPts, 0.085 * S, 18, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1] });
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.44 * S, 0.20 * S, 0.03 * S, 2, 2.4, 1.24));
    const rRosette = 0.075 * S;
    const rosetteGeo = makeLatheProfile([[0, 0], [rRosette, 0], [rRosette * 0.88, 0.04 * S], [rRosette * 0.42, 0.065 * S], [0, 0.07 * S]], 10);

    for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
        const archMold = makeMesh(`arch_archivolt_${fTag}`, archivoltGeo, matTrim);
        archMold.position.set(0, L.springY, sz * (L.archD * 0.5 - 0.01 * S));
        if (sz < 0) archMold.rotation.y = Math.PI;
        const ks = markNamedPart(makeMesh(`arch_keystone_${fTag}`, keystoneGeo, matMarble));
        ks.position.set(0, L.springY + L.spanHalf + 0.14 * S, sz * (L.archD * 0.5 + 0.03 * S));
        const ros = makeMesh(`arch_keystone_rosette_${fTag}`, rosetteGeo, matBronze);
        ros.position.set(0, L.springY + L.spanHalf + 0.14 * S, sz * (L.archD * 0.5 + 0.125 * S));
        ros.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(archMold, ks, ros);
    }
    archivoltGeo.dispose(); keystoneGeo.dispose(); rosetteGeo.dispose();

    const architrave = markNamedPart(makeMesh('entablature_architrave', bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.16 * S, L.architraveH, L.pierD + 0.16 * S, 0.035 * S, 2, L.smooth)), matTrim));
    architrave.position.set(0, L.archTopY + L.architraveH * 0.5, 0);
    const friezeY = L.archTopY + L.architraveH + L.friezeH * 0.5 - 0.015 * S;
    const frieze = markNamedPart(makeMesh('entablature_frieze', makeRoundedBox(L.totalW + 0.08 * S, L.friezeH, L.pierD + 0.08 * S, 0.03 * S, 2, L.smooth), matMarble));
    frieze.position.set(0, friezeY, 0);
    const corniceY = friezeY + L.friezeH * 0.5 + L.corniceH * 0.5 - 0.015 * S;
    const cornice = markNamedPart(makeMesh('entablature_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.42 * S, L.corniceH, L.pierD + 0.42 * S, 0.04 * S, 2, L.smooth)), matTrim));
    cornice.position.set(0, corniceY, 0);
    animGroup.add(architrave, frieze, cornice);

    const friezeDecalMat = makeCanvasDecal('mat_arch_frieze_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(28, 28, w - 56, h - 56);
        ctx2d.fillStyle = '#4A3E30';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SENATVS POPVLVSQVE', w * 0.5, h * 0.5, w - 96);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.14 });

    const plaqueW = Math.min(L.totalW * 0.68, 2.9 * S);
    const plaqueH = L.friezeH * 0.72;
    mountSurfaceDecal('arch_frieze_plaque_f', frieze, friezeDecalMat, [plaqueW, plaqueH], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });
    mountSurfaceDecal('arch_frieze_plaque_b', frieze, friezeDecalMat, [plaqueW, plaqueH], { face: '-z', surfaceOffset: 0.008 * S, parent: animGroup });

    const medallionMat = makeCanvasDecal('mat_arch_medallion', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 18;
        ctx2d.stroke();
        ctx2d.lineWidth = 10;
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62, 16, 0, Math.PI * 2);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.24 });

    const medSize = 0.44 * S;
    const medOffX = L.spanHalf * 0.72 + L.pierW * 0.22;
    const medOffY = L.archBlockH * 0.24;
    mountSurfaceDecal('arch_spandrel_medallion_l', spandrelMesh, medallionMat, [medSize, medSize], { face: '+z', shape: 'circle', offsetUV: [medOffX, medOffY], surfaceOffset: 0.008 * S, parent: animGroup });
    mountSurfaceDecal('arch_spandrel_medallion_r', spandrelMesh, medallionMat, [medSize, medSize], { face: '+z', shape: 'circle', offsetUV: [-medOffX, medOffY], surfaceOffset: 0.008 * S, parent: animGroup });

    const roofTopY = corniceY + L.corniceH * 0.5 - 0.015 * S;
    if (hasPedimentAndBraziers) {
        const pedHalfW = L.totalW * 0.5 + 0.14 * S;
        const tympGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-pedHalfW, 0], [0, L.pedGableH], [pedHalfW, 0]
        ], L.pierD + 0.04 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.02 * S }));
        const tympanum = markNamedPart(makeMesh('arch_pediment_tympanum', tympGeo, matMarble));
        tympanum.position.set(0, roofTopY, 0);
        animGroup.add(tympanum);

        const slopeLen = Math.hypot(pedHalfW + 0.14 * S, L.pedGableH + 0.06 * S);
        const slopeAng = Math.atan2(L.pedGableH, pedHalfW);
        const rakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(slopeLen, 0.15 * S, L.pierD + 0.34 * S, 0.03 * S, 2, L.smooth));
        for (const [rSide, sx] of [['l', 1], ['r', -1]]) {
            const rake = makeMesh(`arch_pediment_raking_${rSide}`, rakeGeo, matTrim);
            rake.position.set(sx * pedHalfW * 0.5, roofTopY + L.pedGableH * 0.5 + 0.05 * S, 0);
            rake.rotation.z = -sx * slopeAng;
            animGroup.add(rake);
        }
        rakeGeo.dispose();

        const rAcro = 0.14 * S;
        const acroGeo = makeLatheProfile([
            [0, 0], [rAcro * 1.15, 0], [rAcro * 1.1, 0.08 * S],
            [rAcro * 0.65, 0.14 * S], [rAcro * 0.95, 0.24 * S],
            [rAcro * 0.52, 0.34 * S], [0, 0.40 * S]
        ], 12);
        const apexAcro = markNamedPart(makeMesh('arch_acroterion_apex', acroGeo, matBronze));
        apexAcro.position.set(0, roofTopY + L.pedGableH + 0.07 * S, 0);
        animGroup.add(apexAcro);
        for (const [aSide, sx] of [['l', 1], ['r', -1]]) {
            const sideAcro = makeMesh(`arch_acroterion_${aSide}`, acroGeo, matBronze);
            sideAcro.position.set(sx * (pedHalfW + 0.02 * S), roofTopY + 0.06 * S, 0);
            sideAcro.scale.set(0.82, 0.82, 0.82);
            animGroup.add(sideAcro);
        }
        acroGeo.dispose();

        const brazBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.78 * S, 0.50 * S, 0.04 * S, 2, L.smooth, 0.88));
        const rBowl = 0.24 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [rBowl * 0.58, 0], [rBowl * 0.45, 0.08 * S],
            [rBowl * 0.96, 0.18 * S], [rBowl * 1.06, 0.28 * S],
            [rBowl * 0.88, 0.28 * S], [rBowl * 0.64, 0.14 * S], [0, 0.12 * S]
        ], 14);
        const emberGeo = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });

        const maxBrazX = L.plinthW * 0.5 - 0.36 * S;
        const brazX = Math.min(L.pierCenterX + 0.12 * S, maxBrazX);
        const brazZ = Math.min(L.pierD * 0.5 + 0.42 * S, L.plinthD * 0.5 - 0.36 * S);
        for (const [bSide, sx] of [['l', 1], ['r', -1]]) {
            const bBase = markNamedPart(makeMesh(`brazier_pedestal_${bSide}`, brazBaseGeo, matTrim));
            bBase.position.set(sx * brazX, L.baseY + 0.38 * S, brazZ);
            const bBowl = markNamedPart(makeMesh(`brazier_bowl_${bSide}`, bowlGeo, matBronze));
            bBowl.position.set(sx * brazX, L.baseY + 0.75 * S, brazZ);
            const bEmber = makeMesh(`brazier_ember_${bSide}`, emberGeo, matGlow, false);
            bEmber.position.set(sx * brazX, L.baseY + 0.96 * S, brazZ);
            animGroup.add(bBase, bBowl, bEmber);
        }
        brazBaseGeo.dispose(); bowlGeo.dispose(); emberGeo.dispose();

        const vinePts = [
            [-L.pierCenterX - L.pierW * 0.48, roofTopY + 0.04 * S, L.pierD * 0.32],
            [-L.pierCenterX - L.pierW * 0.52, L.archTopY - 0.18 * S, L.pierD * 0.44],
            [-L.pierCenterX - L.pierW * 0.50, L.springY - 0.32 * S, L.pierD * 0.48],
            [-L.pierCenterX - L.pierW * 0.44, shaftY - 0.46 * S, L.pierD * 0.46],
            [-L.pierCenterX - L.pierW * 0.48, pierBaseY + 0.42 * S, L.pierD * 0.48]
        ];
        const vineMesh = markNamedPart(makeMesh('laurel_vine_stem', makeTaperedTube(vinePts, [0.036 * S, 0.032 * S, 0.028 * S, 0.024 * S, 0.018 * S], 14, 6), matFoliage));
        animGroup.add(vineMesh);

        const leafGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05 });
        for (let i = 0; i < 4; i++) {
            const p = vinePts[i];
            const leaf = makeMesh(`laurel_cluster_${i + 1}`, leafGeo, matFoliage);
            leaf.position.set(p[0] - 0.03 * S, p[1] - 0.08 * S, p[2] + 0.04 * S);
            leaf.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.25);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const rShield = 0.22 * S;
        const shieldGeo = makeLatheProfile([[0, 0], [rShield, 0], [rShield * 0.96, 0.035 * S], [rShield * 0.55, 0.065 * S], [0, 0.08 * S]], 14);
        const shield = markNamedPart(makeMesh('pier_asymmetric_shield', shieldGeo, matBronze));
        shield.position.set(L.pierCenterX, shaftY + 0.08 * S, L.pierD * 0.5 + 0.015 * S);
        shield.rotation.x = Math.PI * 0.5;
        animGroup.add(shield);
    } else {
        const attic = markNamedPart(makeMesh('entablature_attic', bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.08 * S, L.atticH, L.pierD + 0.08 * S, 0.035 * S, 2, L.smooth)), matMarble));
        attic.position.set(0, roofTopY + L.atticH * 0.5, 0);
        const atticCap = makeMesh('entablature_attic_cap', makeRoundedBox(L.totalW + 0.22 * S, 0.09 * S, L.pierD + 0.22 * S, 0.025 * S, 2, L.smooth), matTrim);
        atticCap.position.set(0, roofTopY + L.atticH + 0.03 * S, 0);
        animGroup.add(attic, atticCap);

        const rUrn = 0.14 * S;
        const urnGeo = makeLatheProfile([
            [0, 0], [rUrn * 0.85, 0], [rUrn * 0.65, 0.08 * S],
            [rUrn * 1.15, 0.20 * S], [rUrn * 0.82, 0.32 * S],
            [rUrn * 0.96, 0.38 * S], [0, 0.42 * S]
        ], 12);
        for (const [uSide, sx] of [['l', 1], ['r', -1]]) {
            const urn = makeMesh(`attic_urn_${uSide}`, urnGeo, matBronze);
            urn.position.set(sx * L.pierCenterX, roofTopY + L.atticH + 0.06 * S, 0);
            animGroup.add(urn);
        }
        urnGeo.dispose();

        const scrollStone = markNamedPart(makeMesh('plinth_scroll_stone', makeRoundedBox(0.42 * S, 0.26 * S, 0.34 * S, 0.05 * S, 2, 2.4), matMarble));
        scrollStone.position.set(-L.pierCenterX - 0.14 * S, L.baseY + 0.12 * S, Math.min(L.pierD * 0.5 + 0.36 * S, L.plinthD * 0.5 - 0.30 * S));
        scrollStone.rotation.y = 0.24;
        animGroup.add(scrollStone);
    }

    addSocket('front_entry', animGroup, [0, L.baseY, L.plinthD * 0.5 - 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, friezeY, L.pierD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthBase, { name: 'col_arch_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodesL, { name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodesR, { name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spandrelMesh, architrave, frieze, cornice], { name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}