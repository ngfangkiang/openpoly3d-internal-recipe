// Asset: linen_pillow_bolster | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted gravity-settled flax linen bolster with corded piping, radial end pleats,
// concealed rear zipper placket, optional braided tassels, and saddle-leather cinch straps.

export const meta = {
    id: 'linen_pillow_bolster',
    name: 'Linen Pillow Bolster',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cushion_accent', 'lounge_bolster', 'surface_placement'],
    sceneTags: ['pillow', 'bolster', 'linen', 'cushion', 'interior', 'bedroom', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oatmeal_linen', options: ['oatmeal_linen', 'sage_olive', 'terracotta_clay', 'indigo_chambray'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bolsterLength: { type: 'number', group: 'proportion', default: 0.66, min: 0.48, max: 0.84, step: 0.06 },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasTasselEnds: { type: 'boolean', group: 'structure', default: true },
        hasLeatherCinch: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oatmeal Atelier Bolster', values: { colorway: 'oatmeal_linen', accentColor: '', bolsterLength: 0.66, plumpness: 1.0, hasTasselEnds: true, hasLeatherCinch: true, scale: 1.0 } },
        compact_min: { label: 'Minimalist Sage Roll', values: { colorway: 'sage_olive', accentColor: '', bolsterLength: 0.48, plumpness: 0.90, hasTasselEnds: false, hasLeatherCinch: false, scale: 0.90 } },
        grand_max: { label: 'Grand Terracotta Lounge', values: { colorway: 'terracotta_clay', accentColor: '', bolsterLength: 0.84, plumpness: 1.15, hasTasselEnds: true, hasLeatherCinch: true, scale: 1.15 } },
        night_or_state: { label: 'Indigo Tassel Cushion', values: { colorway: 'indigo_chambray', accentColor: '#D4A24C', bolsterLength: 0.66, plumpness: 1.05, hasTasselEnds: true, hasLeatherCinch: false, scale: 1.0 } },
        alt_silhouette: { label: 'Belted Study Bolster', values: { colorway: 'oatmeal_linen', accentColor: '#C93B4B', bolsterLength: 0.72, plumpness: 0.95, hasTasselEnds: false, hasLeatherCinch: true, scale: 1.05 } }
    },
    relatedAssets: ['tufted_linen_daybed', 'woven_rattan_pouf', 'folded_knit_throw', 'nordic_oak_nightstand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oatmeal_linen', 'sage_olive', 'terracotta_clay', 'indigo_chambray'], 'oatmeal_linen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bolsterLength = clamp(options.bolsterLength, 0.48, 0.84, 0.66);
    const plumpness = clamp(options.plumpness, 0.85, 1.20, 1.0);
    const hasTasselEnds = options.hasTasselEnds !== undefined ? Boolean(options.hasTasselEnds) : true;
    const hasLeatherCinch = options.hasLeatherCinch !== undefined ? Boolean(options.hasLeatherCinch) : true;
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bolsterLength, plumpness, hasTasselEnds, hasLeatherCinch, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oatmeal_linen: { linen: '#E6DCCB', piping: '#C7B69B', accent: '#9B6A4A', leather: '#7C4D2B', brass: '#D4A24C', button: '#B89F7D' },
        sage_olive: { linen: '#8FA38A', piping: '#6B7E67', accent: '#E5DCC8', leather: '#6B4426', brass: '#CFA04E', button: '#586A54' },
        terracotta_clay: { linen: '#C47353', piping: '#9B5439', accent: '#F2E5D0', leather: '#5A3620', brass: '#D8A852', button: '#8A462E' },
        indigo_chambray: { linen: '#4B6382', piping: '#354861', accent: '#E8DEC8', leather: '#6E4325', brass: '#D4A24C', button: '#2E3F57' }
    };
    const pal = PALETTES[colorway] || PALETTES.oatmeal_linen;
    const accentHex = resolveHex(accentColor, pal.accent);

    const rBody = 0.115 * plumpness * S;
    const bodySquashY = 0.91;
    const bodyStretchZ = 1.05;
    const len = bolsterLength * S;
    const halfLen = len * 0.5;

    const L = strictLayout({
        S, len, halfLen, rBody, bodySquashY, bodyStretchZ,
        rBodyY: rBody * bodySquashY,
        rBodyZ: rBody * bodyStretchZ,
        centerY: rBody * bodySquashY,
        rEnd: rBody * 0.84,
        capInset: 0.026 * S,
        rPipe: 0.0095 * S,
        rBtn: 0.022 * S * plumpness,
        bandHalfW: Math.min(0.068 * S, halfLen * 0.24),
        strapOffsetX: halfLen * 0.44,
        strapW: 0.028 * S,
        strapT: 0.0065 * S,
        hasTasselEnds,
        hasLeatherCinch
    });

    const matLinen = makeMat('mat_bolster_linen', 'primary_surface', {
        color: pal.linen, roughness: 0.88, metalness: 0.01,
        microKind: 'cloth_fold', aoMode: 'warm', aoAxis: 'y', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matPiping = makeMat('mat_bolster_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.80, metalness: 0.02,
        microKind: 'cloth', aoMode: 'warm', aoAxis: 'y'
    });
    const matAccent = makeMat('mat_bolster_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.84, metalness: 0.02,
        microKind: 'woven_basket', aoMode: 'warm', aoAxis: 'y'
    });
    const matLeather = makeMat('mat_bolster_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.03,
        microKind: 'leather', aoMode: 'warm', aoAxis: 'y'
    });
    const matBrass = makeMat('mat_bolster_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88
    });
    const matButton = makeMat('mat_bolster_button', 'wood_natural', {
        color: pal.button, roughness: 0.42, metalness: 0.04, microKind: 'wood'
    });

    const matLabelDecal = makeCanvasDecal('mat_bolster_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5EFE2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8C7558';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = '#4A3B2C';
        ctx.font = `700 ${Math.round(h * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER LINEN', w * 0.5, h * 0.38, w * 0.78);
        ctx.fillStyle = '#7D6348';
        ctx.font = `600 ${Math.round(h * 0.16)}px sans-serif`;
        ctx.fillText('100% PURE FLAX', w * 0.5, h * 0.68, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oatmeal_linen;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_bolster_linen) matByName.mat_bolster_linen.color.set(p.linen);
        if (matByName.mat_bolster_piping) matByName.mat_bolster_piping.color.set(p.piping);
        if (matByName.mat_bolster_accent) matByName.mat_bolster_accent.color.set(aHex);
        if (matByName.mat_bolster_leather) matByName.mat_bolster_leather.color.set(p.leather);
        if (matByName.mat_bolster_brass) matByName.mat_bolster_brass.color.set(p.brass);
        if (matByName.mat_bolster_button) matByName.mat_bolster_button.color.set(p.button);
    });

    const evalBolsterRadiusAtX = (xVal) => {
        const u = Math.min(1, Math.abs(xVal) / L.halfLen);
        let r = L.rBody * (1.03 - 0.04 * u * u);
        if (L.hasLeatherCinch) {
            const distStrap = Math.abs(Math.abs(xVal) - L.strapOffsetX);
            const cinch = Math.exp(-Math.pow(distStrap / (0.042 * S), 2));
            r -= L.rBody * 0.055 * cinch;
        }
        return r;
    };

    const corePts = [];
    corePts.push([0, -L.halfLen + L.capInset]);
    corePts.push([L.rEnd * 0.28, -L.halfLen + L.capInset * 0.82]);
    corePts.push([L.rEnd * 0.68, -L.halfLen + L.capInset * 0.36]);
    corePts.push([L.rEnd, -L.halfLen + 0.008 * S]);
    corePts.push([L.rBody * 0.94, -L.halfLen * 0.90]);
    const bodySteps = 14;
    for (let i = 0; i <= bodySteps; i++) {
        const t = i / bodySteps;
        const xPos = -L.halfLen * 0.82 + t * (L.halfLen * 1.64);
        corePts.push([evalBolsterRadiusAtX(xPos), xPos]);
    }
    corePts.push([L.rBody * 0.94, L.halfLen * 0.90]);
    corePts.push([L.rEnd, L.halfLen - 0.008 * S]);
    corePts.push([L.rEnd * 0.68, L.halfLen - L.capInset * 0.36]);
    corePts.push([L.rEnd * 0.28, L.halfLen - L.capInset * 0.82]);
    corePts.push([0, L.halfLen - L.capInset]);

    const coreGeo = makeLatheProfile(corePts, 24, [L.bodySquashY, 1.0, L.bodyStretchZ], 35);
    const coreMesh = markNamedPart(makeMesh('bolster_core', coreGeo, matLinen));
    coreMesh.position.set(0, L.centerY, 0);
    coreMesh.rotation.z = -Math.PI * 0.5;
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const bandPts = [];
    const bandSteps = 6;
    const bandClear = 0.0055 * S;
    bandPts.push([evalBolsterRadiusAtX(-L.bandHalfW) - 0.003 * S, -L.bandHalfW]);
    for (let i = 0; i <= bandSteps; i++) {
        const xPos = -L.bandHalfW + (i / bandSteps) * (L.bandHalfW * 2);
        const edgeBevel = (i === 0 || i === bandSteps) ? 0.002 * S : bandClear;
        bandPts.push([evalBolsterRadiusAtX(xPos) + edgeBevel, xPos]);
    }
    bandPts.push([evalBolsterRadiusAtX(L.bandHalfW) - 0.003 * S, L.bandHalfW]);
    const bandGeo = makeLatheProfile(bandPts, 24, [L.bodySquashY, 1.0, L.bodyStretchZ], 30);
    const bandMesh = markNamedPart(makeMesh('bolster_center_band', bandGeo, matAccent));
    bandMesh.position.set(0, L.centerY, 0);
    bandMesh.rotation.z = -Math.PI * 0.5;
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const makeEllipticalRingPoints = (xPos, rBase, clearance, segs = 24) => {
        const pts = [];
        const rY = (rBase + clearance) * L.bodySquashY;
        const rZ = (rBase + clearance) * L.bodyStretchZ;
        for (let i = 0; i < segs; i++) {
            const ang = (i / segs) * Math.PI * 2;
            pts.push([xPos, L.centerY + Math.sin(ang) * rY, Math.cos(ang) * rZ]);
        }
        return pts;
    };

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trimX = sgn * L.bandHalfW;
        const trimPts = makeEllipticalRingPoints(trimX, evalBolsterRadiusAtX(trimX), 0.006 * S, 24);
        const trimGeo = makeTaperedTube(trimPts, 0.0048 * S, 24, 6, { closed: true, profile: 'round' });
        const trimMesh = makeMesh(`bolster_band_trim_${tag}`, trimGeo, matPiping);
        animGroup.add(trimMesh);
        trimGeo.dispose();

        const pipeX = sgn * (L.halfLen - 0.011 * S);
        const pipePts = makeEllipticalRingPoints(pipeX, L.rEnd, 0.0035 * S, 24);
        const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 24, 8, { closed: true, profile: 'round' });
        const pipeMesh = markNamedPart(makeMesh(`bolster_piping_${tag}`, pipeGeo, matPiping));
        animGroup.add(pipeMesh);
        pipeGeo.dispose();

        const pleatCount = 6;
        for (let p = 0; p < pleatCount; p++) {
            const ang = (p / pleatCount) * Math.PI * 2 + (sgn > 0 ? 0.18 : 0.42);
            const rInner = L.rBtn * 0.75;
            const rMid = L.rEnd * 0.54;
            const rOuter = L.rEnd * 0.96;
            const xInner = sgn * (L.halfLen - L.capInset + 0.002 * S);
            const xMid = sgn * (L.halfLen - L.capInset * 0.42);
            const xOuter = sgn * (L.halfLen - 0.010 * S);
            const pPts = [
                [xInner, L.centerY + Math.sin(ang) * rInner * L.bodySquashY, Math.cos(ang) * rInner * L.bodyStretchZ],
                [xMid, L.centerY + Math.sin(ang) * rMid * L.bodySquashY, Math.cos(ang) * rMid * L.bodyStretchZ],
                [xOuter, L.centerY + Math.sin(ang) * rOuter * L.bodySquashY, Math.cos(ang) * rOuter * L.bodyStretchZ]
            ];
            const pGeo = makeTaperedTube(pPts, [0.0055 * S, 0.0105 * S, 0.006 * S], 6, 6, { profile: 'round' });
            const pMesh = makeMesh(`bolster_pleat_${tag}_${p}`, pGeo, matLinen);
            animGroup.add(pMesh);
            pGeo.dispose();
        }

        const btnGeo = makeLatheProfile([
            [0, -0.006 * S], [L.rBtn * 0.85, -0.006 * S], [L.rBtn, 0.002 * S],
            [L.rBtn * 0.92, 0.011 * S], [L.rBtn * 0.52, 0.015 * S], [0, 0.016 * S]
        ], 12);
        const btnMesh = markNamedPart(makeMesh(`bolster_button_${tag}`, btnGeo, matButton));
        btnMesh.position.set(sgn * (L.halfLen - L.capInset + 0.003 * S), L.centerY, 0);
        btnMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(btnMesh);
        btnGeo.dispose();

        if (L.hasTasselEnds) {
            const collarGeo = makeLatheProfile([
                [0, 0], [0.009 * S, 0], [0.010 * S, 0.010 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]
            ], 10);
            const collarMesh = makeMesh(`bolster_tassel_collar_${tag}`, collarGeo, matBrass);
            collarMesh.position.set(sgn * (L.halfLen - L.capInset + 0.015 * S), L.centerY, 0);
            collarMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            animGroup.add(collarMesh);
            collarGeo.dispose();

            const cordStartX = sgn * (L.halfLen - L.capInset + 0.024 * S);
            const cordDropY = Math.max(0.056 * S, L.centerY - 0.046 * S);
            const cordTipX = sgn * (L.halfLen + 0.028 * S);
            const cordZ = (rand() - 0.5) * 0.012 * S;
            const cordGeo = makeTaperedTube([
                [cordStartX, L.centerY, 0],
                [sgn * (L.halfLen + 0.016 * S), L.centerY - 0.014 * S, cordZ * 0.5],
                [cordTipX, cordDropY, cordZ]
            ], 0.0045 * S, 8, 6, { profile: 'round' });
            const cordMesh = makeMesh(`bolster_tassel_cord_${tag}`, cordGeo, matAccent);
            animGroup.add(cordMesh);
            cordGeo.dispose();

            const capGeo = makeLatheProfile([
                [0, 0.016 * S], [0.010 * S, 0.014 * S], [0.014 * S, 0.004 * S], [0.012 * S, 0], [0, 0]
            ], 10);
            const capMesh = makeMesh(`bolster_tassel_cap_${tag}`, capGeo, matBrass);
            capMesh.position.set(cordTipX, cordDropY - 0.012 * S, cordZ);
            capMesh.rotation.set((rand() - 0.5) * 0.06, 0, sgn * -0.09);
            animGroup.add(capMesh);
            capGeo.dispose();

            const skirtH = Math.min(0.048 * S, Math.max(0.032 * S, cordDropY - 0.016 * S));
            const skirtGeo = makeLatheProfile([
                [0, skirtH], [0.012 * S, skirtH], [0.017 * S, skirtH * 0.45],
                [0.022 * S, 0.004 * S], [0.016 * S, 0], [0, 0]
            ], 12);
            const skirtMesh = markNamedPart(makeMesh(`bolster_tassel_skirt_${tag}`, skirtGeo, matAccent));
            skirtMesh.position.set(cordTipX + sgn * 0.002 * S, cordDropY - 0.010 * S - skirtH, cordZ);
            skirtMesh.rotation.set((rand() - 0.5) * 0.06, 0, sgn * -0.09);
            animGroup.add(skirtMesh);
            skirtGeo.dispose();
        }
    }

    const placketLen = L.len * 0.64;
    const placketGeo = makeRoundedBox(placketLen, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.5);
    const placketMesh = markNamedPart(makeMesh('bolster_rear_placket', placketGeo, matPiping));
    placketMesh.position.set(0, L.centerY - L.rBodyY * 0.16, -(L.rBodyZ * 0.97));
    animGroup.add(placketMesh);
    placketGeo.dispose();

    const zipX = -placketLen * 0.44;
    const sliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5));
    const sliderMesh = makeMesh('bolster_zipper_slider', sliderGeo, matBrass);
    sliderMesh.position.set(zipX, L.centerY - L.rBodyY * 0.16, -(L.rBodyZ * 0.97) - 0.007 * S);
    animGroup.add(sliderMesh);
    sliderGeo.dispose();

    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.024 * S, 0.005 * S, 0.0025 * S, 1, 2.5));
    const pullMesh = makeMesh('bolster_zipper_pull', pullGeo, matBrass);
    pullMesh.position.set(zipX, L.centerY - L.rBodyY * 0.16 - 0.012 * S, -(L.rBodyZ * 0.97) - 0.011 * S);
    pullMesh.rotation.x = 0.22;
    animGroup.add(pullMesh);
    pullGeo.dispose();

    const labelX = L.halfLen * 0.58;
    const labelAng = -0.34;
    const rAtLabel = evalBolsterRadiusAtX(labelX);
    const labelTabGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.007 * S, 0.002 * S, 1, 2.5);
    const labelTab = markNamedPart(makeMesh('bolster_label_tab', labelTabGeo, matPiping));
    labelTab.position.set(
        labelX,
        L.centerY + Math.sin(labelAng) * rAtLabel * L.bodySquashY,
        Math.cos(labelAng) * rAtLabel * L.bodyStretchZ + 0.001 * S
    );
    labelTab.rotation.x = -labelAng;
    animGroup.add(labelTab);
    mountSurfaceDecal('bolster_label_decal', labelTab, matLabelDecal, [0.050 * S, 0.024 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    labelTabGeo.dispose();

    if (L.hasLeatherCinch) {
        const buckleAng = 0.72;
        const keeperAng = 0.42;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.strapOffsetX;
            const rLocal = evalBolsterRadiusAtX(sx);

            const strapPts = makeEllipticalRingPoints(sx, rLocal, 0.006 * S, 24);
            const strapGeo = makeTaperedTube(strapPts, L.strapW * 0.5, 24, 8, {
                closed: true, profile: 'strap', aspect: 0.28, normalHint: [1, 0, 0]
            });
            const strapMesh = markNamedPart(makeMesh(`bolster_strap_${tag}`, strapGeo, matLeather));
            animGroup.add(strapMesh);
            strapGeo.dispose();

            const bY = L.centerY + Math.sin(buckleAng) * (rLocal + 0.009 * S) * L.bodySquashY;
            const bZ = Math.cos(buckleAng) * (rLocal + 0.009 * S) * L.bodyStretchZ;
            const buckleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.strapW + 0.012 * S, 0.032 * S, 0.011 * S, 0.006 * S, 0.008 * S, 0.002 * S));
            const buckleMesh = markNamedPart(makeMesh(`bolster_buckle_${tag}`, buckleGeo, matBrass));
            buckleMesh.position.set(sx, bY, bZ);
            buckleMesh.rotation.x = -buckleAng;
            animGroup.add(buckleMesh);
            buckleGeo.dispose();

            const kY = L.centerY + Math.sin(keeperAng) * (rLocal + 0.009 * S) * L.bodySquashY;
            const kZ = Math.cos(keeperAng) * (rLocal + 0.009 * S) * L.bodyStretchZ;
            const keeperGeo = makeRoundedBox(L.strapW + 0.008 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5);
            const keeperMesh = makeMesh(`bolster_keeper_${tag}`, keeperGeo, matLeather);
            keeperMesh.position.set(sx, kY, kZ);
            keeperMesh.rotation.x = -keeperAng;
            animGroup.add(keeperMesh);
            keeperGeo.dispose();

            const rivetAng = 1.05;
            const rvY = L.centerY + Math.sin(rivetAng) * (rLocal + 0.009 * S) * L.bodySquashY;
            const rvZ = Math.cos(rivetAng) * (rLocal + 0.009 * S) * L.bodyStretchZ;
            const rivetGeo = makeLatheProfile([[0, 0], [0.0065 * S, 0], [0.006 * S, 0.0035 * S], [0, 0.005 * S]], 8);
            const rivetMesh = makeMesh(`bolster_rivet_${tag}`, rivetGeo, matBrass);
            rivetMesh.position.set(sx, rvY, rvZ);
            rivetMesh.rotation.x = Math.PI * 0.5 - rivetAng;
            animGroup.add(rivetMesh);
            rivetGeo.dispose();

            const dRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.5));
            const dRingMesh = makeMesh(`bolster_dring_${tag}`, dRingGeo, matBrass);
            dRingMesh.position.set(sx, L.centerY + (rLocal + 0.008 * S) * L.bodySquashY, 0);
            animGroup.add(dRingMesh);
            dRingGeo.dispose();
        }

        const rTopAtStrap = evalBolsterRadiusAtX(L.strapOffsetX) * L.bodySquashY;
        const rTopCenter = evalBolsterRadiusAtX(0) * L.bodySquashY;
        const handlePts = [
            [-L.strapOffsetX, L.centerY + rTopAtStrap + 0.008 * S, 0],
            [-L.strapOffsetX * 0.55, L.centerY + rTopCenter + 0.036 * S, 0],
            [0, L.centerY + rTopCenter + 0.044 * S, 0],
            [L.strapOffsetX * 0.55, L.centerY + rTopCenter + 0.036 * S, 0],
            [L.strapOffsetX, L.centerY + rTopAtStrap + 0.008 * S, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 14, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
        const handleMesh = markNamedPart(makeMesh('bolster_carry_handle', handleGeo, matLeather));
        animGroup.add(handleMesh);
        handleGeo.dispose();
    }

    addSocket('top_stack', animGroup, [0, L.centerY + L.rBodyY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [0, L.centerY + L.rBodyY, 0], [0, 0, 0], { provides: 'prop_small', accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_bolster_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}