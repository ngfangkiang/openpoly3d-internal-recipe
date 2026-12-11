// Asset: tavern_beer_mug | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Dwarf-crafted oak & brass tavern tankard with overflowing sculpted foam crown, staves, rivets, and heraldic crest.

export const meta = {
    id: 'tavern_beer_mug',
    name: 'Tavern Beer Mug',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink', 'tavern_prop'],
    sceneTags: ['beer', 'mug', 'tankard', 'drink', 'tavern', 'food', 'pickup', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        brewStyle: { type: 'select', group: 'style', default: 'golden_ale', options: ['golden_ale', 'dark_stout', 'amber_mead'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mugHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        foamLevel: { type: 'number', group: 'proportion', default: 0.75, min: 0.35, max: 1.0, step: 0.10 },
        hasCoasterAndCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Tavern Ale', values: { brewStyle: 'golden_ale', accentColor: '', mugHeight: 1.0, foamLevel: 0.75, hasCoasterAndCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Half-Pint Mead', values: { brewStyle: 'amber_mead', accentColor: '', mugHeight: 0.82, foamLevel: 0.40, hasCoasterAndCrest: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Dwarven Feast Stein', values: { brewStyle: 'golden_ale', accentColor: '', mugHeight: 1.22, foamLevel: 1.0, hasCoasterAndCrest: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Lantern-Lit Honey Mead', values: { brewStyle: 'amber_mead', accentColor: '#FF9E2C', mugHeight: 1.05, foamLevel: 0.80, hasCoasterAndCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Dark Stout', values: { brewStyle: 'dark_stout', accentColor: '', mugHeight: 0.92, foamLevel: 0.90, hasCoasterAndCrest: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['oak_beer_barrel', 'roasted_turkey_platter', 'tavern_wooden_stool', 'pretzel_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const brewStyle = pick(options.brewStyle, ['golden_ale', 'dark_stout', 'amber_mead'], 'golden_ale');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mugHeight = clamp(options.mugHeight, 0.80, 1.25, 1.0);
    const foamLevel = clamp(options.foamLevel, 0.35, 1.0, 0.75);
    const hasCoasterAndCrest = options.hasCoasterAndCrest !== undefined ? Boolean(options.hasCoasterAndCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ brewStyle, accentColor, mugHeight, foamLevel, hasCoasterAndCrest, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'loot_pickup',
        sceneTags: meta.sceneTags, roleHint: 'dwarf_veteran'
    });

    const PALETTES = {
        golden_ale: { wood: '#9C6B3F', darkWood: '#6E4726', hoop: '#454D57', brass: '#D4A24C', beer: '#E38B1E', foam: '#FFF6E5' },
        dark_stout: { wood: '#7D512D', darkWood: '#4E311A', hoop: '#3A414A', brass: '#C79642', beer: '#3B1E10', foam: '#F7E7CE' },
        amber_mead: { wood: '#A87442', darkWood: '#734A26', hoop: '#4E555E', brass: '#E2B254', beer: '#D96B1A', foam: '#FFF8EB' }
    };
    const pal = PALETTES[brewStyle] || PALETTES.golden_ale;
    const beerHex = resolveHex(accentColor, pal.beer);

    const L = strictLayout({
        S,
        coasterH: hasCoasterAndCrest ? 0.022 * S : 0,
        baseY: hasCoasterAndCrest ? 0.016 * S : 0,
        rCoaster: 0.162 * S,
        mugH: 0.32 * mugHeight * S,
        rBot: 0.122 * S,
        rMid: 0.132 * S,
        rTop: 0.112 * S,
        rInner: 0.094 * S,
        wallThick: 0.018 * S,
        hoopThick: 0.011 * S,
        handleReachX: 0.096 * S,
        handleGripX: 0.128 * S + 0.096 * S,
        foamScale: (0.65 + 0.45 * foamLevel) * S,
        hasCoasterAndCrest
    });

    const evalBarrelR = (yLocal) => {
        const u = Math.max(0, Math.min(1, yLocal / L.mugH));
        const baseLin = L.rBot + (L.rTop - L.rBot) * u;
        const bulge = (L.rMid - (L.rBot + L.rTop) * 0.5) * Math.sin(u * Math.PI);
        return baseLin + bulge;
    };

    const matWood = makeMat('mat_mug_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matDarkWood = makeMat('mat_mug_coaster', 'wood_natural', {
        color: pal.darkWood, roughness: 0.82, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_mug_iron', 'metal_hardware', {
        color: pal.hoop, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_mug_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFoam = makeMat('mat_mug_foam', 'organic_skin', {
        color: pal.foam, roughness: 0.46, metalness: 0.0, aoMode: 'warm'
    });
    const matBeer = makeMat('mat_mug_beer', 'emissive_core', {
        color: beerHex, roughness: 0.14, metalness: 0.06,
        emissive: beerHex, emissiveIntensity: nightMode ? 0.95 : 0.10,
        dayEmissive: beerHex, dayEmissiveIntensity: 0.10,
        nightEmissive: beerHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_mug_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3C2616';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFF0C2';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        // Stylized golden barley stalks
        ctx.strokeStyle = '#E6B84C';
        ctx.fillStyle = '#FFD36E';
        ctx.lineWidth = w * 0.024;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx, cy + r * 0.46);
            ctx.quadraticCurveTo(cx + sgn * r * 0.34, cy + r * 0.10, cx + sgn * r * 0.20, cy - r * 0.42);
            ctx.stroke();
            for (let k = 0; k < 4; k++) {
                const t = 0.22 + k * 0.19;
                const gx = cx + sgn * r * (0.28 - k * 0.025);
                const gy = cy + r * (0.26 - t * 0.78);
                ctx.save();
                ctx.translate(gx, gy);
                ctx.rotate(sgn * (-0.45 + k * 0.08));
                ctx.beginPath();
                ctx.ellipse(0, 0, w * 0.045, w * 0.022, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        // Center tavern star
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI / 2;
            const rad = i % 2 === 0 ? r * 0.22 : r * 0.09;
            const px = cx + Math.cos(ang) * rad;
            const py = cy - r * 0.06 + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.brewStyle] || PALETTES.golden_ale;
        const bHex = rHex(applied.accentColor, p.beer);
        if (matByName.mat_mug_wood) matByName.mat_mug_wood.color.set(p.wood);
        if (matByName.mat_mug_coaster) matByName.mat_mug_coaster.color.set(p.darkWood);
        if (matByName.mat_mug_iron) matByName.mat_mug_iron.color.set(p.hoop);
        if (matByName.mat_mug_brass) matByName.mat_mug_brass.color.set(p.brass);
        if (matByName.mat_mug_foam) matByName.mat_mug_foam.color.set(p.foam);
        if (matByName.mat_mug_beer) {
            matByName.mat_mug_beer.color.set(bHex);
            setDayEmissive(matByName.mat_mug_beer, bHex, 0.10);
            setNightEmissive(matByName.mat_mug_beer, bHex, 0.95);
        }
        if (matByName.mat_mug_crest_decal) {
            setDayEmissive(matByName.mat_mug_crest_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_mug_crest_decal, rHex(applied.accentColor, '#FF9E2C'), 0.55);
        }
    });

    // 1. Optional Carved Wooden Tavern Coaster
    if (L.hasCoasterAndCrest) {
        const coasterGeo = makeLatheProfile([
            [0, 0], [L.rCoaster * 0.92, 0], [L.rCoaster, 0.007 * S],
            [L.rCoaster * 0.97, L.coasterH], [L.rCoaster * 0.84, L.coasterH],
            [L.rCoaster * 0.80, L.baseY], [0, L.baseY]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('mug_coaster', coasterGeo, matDarkWood)));
        coasterGeo.dispose();

        const coasterRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCoaster * 0.86, L.coasterH - 0.002 * S], [L.rCoaster * 0.96, L.coasterH - 0.002 * S],
            [L.rCoaster * 0.95, L.coasterH + 0.004 * S], [L.rCoaster * 0.87, L.coasterH + 0.004 * S]
        ], 16));
        animGroup.add(makeMesh('mug_coaster_inlay', coasterRingGeo, matBrass));
        coasterRingGeo.dispose();
    }

    // 2. Primary Tankard Barrel Core & Recessed Inner Well
    const barrelPts = [
        [0, L.baseY],
        [L.rBot * 0.94, L.baseY],
        [L.rBot, L.baseY + L.mugH * 0.06],
        [evalBarrelR(L.mugH * 0.25), L.baseY + L.mugH * 0.25],
        [evalBarrelR(L.mugH * 0.50), L.baseY + L.mugH * 0.50],
        [evalBarrelR(L.mugH * 0.75), L.baseY + L.mugH * 0.75],
        [L.rTop, L.baseY + L.mugH * 0.96],
        [L.rTop * 0.96, L.baseY + L.mugH],
        [L.rInner, L.baseY + L.mugH],
        [L.rInner, L.baseY + L.mugH * 0.76],
        [0, L.baseY + L.mugH * 0.76]
    ];
    const barrelGeo = makeLatheProfile(barrelPts, 20);
    animGroup.add(markNamedPart(makeMesh('mug_barrel_core', barrelGeo, matWood)));
    barrelGeo.dispose();

    // 3. Sculpted Vertical Oak Staves (10 staves around perimeter for chunky barrel silhouette)
    const staveCount = 10;
    for (let i = 0; i < staveCount; i++) {
        const ang = (i / staveCount) * Math.PI * 2 + Math.PI / staveCount;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const yLocal = L.mugH * (0.04 + (k / 5) * 0.90);
            const r = evalBarrelR(yLocal) - 0.002 * S;
            pts.push([c * r, L.baseY + yLocal, s * r]);
        }
        const staveGeo = makeTaperedTube(pts, 0.015 * S, 8, 6, { profile: 'd_trim', aspect: 1.55, normalHint: [c, 0, s] });
        animGroup.add(makeMesh(`mug_stave_${i + 1}`, staveGeo, i % 2 === 0 ? matWood : matDarkWood));
        staveGeo.dispose();
    }

    // 4. Opaque Glossy Beer Meniscus (Zero Z-sort risk)
    const beerTopY = L.baseY + L.mugH * 0.90;
    const beerGeo = makeLatheProfile([
        [0, L.baseY + L.mugH * 0.78],
        [L.rInner * 1.02, L.baseY + L.mugH * 0.78],
        [L.rInner * 1.02, beerTopY],
        [L.rInner * 0.70, beerTopY + 0.006 * S],
        [0, beerTopY + 0.008 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('mug_beer_liquid', beerGeo, matBeer, false)));
    beerGeo.dispose();

    // 5. Forged Iron Barrel Hoops, Top Brass Collar & Chunky Rivets
    const hoopConfigs = [
        { name: 'mug_hoop_bot', yFrac: 0.21, bandH: 0.036 * S },
        { name: 'mug_hoop_top', yFrac: 0.77, bandH: 0.036 * S }
    ];
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    let rivetIdx = 1;
    for (const hc of hoopConfigs) {
        const y0 = L.mugH * hc.yFrac - hc.bandH * 0.5;
        const y1 = L.mugH * hc.yFrac + hc.bandH * 0.5;
        const r0 = evalBarrelR(y0) + L.hoopThick;
        const r1 = evalBarrelR(y1) + L.hoopThick;
        const rIn0 = evalBarrelR(y0) - 0.004 * S;
        const rIn1 = evalBarrelR(y1) - 0.004 * S;
        const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rIn0, L.baseY + y0], [r0, L.baseY + y0 + 0.003 * S],
            [r1, L.baseY + y1 - 0.003 * S], [rIn1, L.baseY + y1]
        ], 20));
        animGroup.add(markNamedPart(makeMesh(hc.name, hoopGeo, matIron)));
        hoopGeo.dispose();

        const yMid = L.mugH * hc.yFrac;
        const rRiv = evalBarrelR(yMid) + L.hoopThick + 0.002 * S;
        for (let ri = 0; ri < 4; ri++) {
            const ang = (ri * 0.5 + 0.25) * Math.PI;
            const riv = makeMesh(`mug_rivet_${rivetIdx++}`, rivetGeo, matBrass);
            riv.position.set(Math.cos(ang) * rRiv, L.baseY + yMid, Math.sin(ang) * rRiv);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const rimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner * 0.96, L.baseY + L.mugH - 0.008 * S],
        [L.rTop + 0.011 * S, L.baseY + L.mugH - 0.012 * S],
        [L.rTop + 0.013 * S, L.baseY + L.mugH + 0.008 * S],
        [L.rTop * 0.94, L.baseY + L.mugH + 0.012 * S],
        [L.rInner * 0.96, L.baseY + L.mugH + 0.006 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('mug_rim_collar', rimCollarGeo, matBrass)));
    rimCollarGeo.dispose();

    // 6. Ergonomic Chunky D-Handle on +X with Forged Brackets & Thumb Rest
    const hTopY = L.mugH * 0.77;
    const hBotY = L.mugH * 0.21;
    const rTopH = evalBarrelR(hTopY);
    const rBotH = evalBarrelR(hBotY);
    const handlePts = [
        [rTopH - 0.012 * S, L.baseY + hTopY, 0],
        [rTopH + L.handleReachX * 0.65, L.baseY + hTopY + 0.008 * S, 0],
        [L.rMid + L.handleReachX, L.baseY + L.mugH * 0.60, 0],
        [L.rMid + L.handleReachX * 0.98, L.baseY + L.mugH * 0.38, 0],
        [rBotH + L.handleReachX * 0.58, L.baseY + hBotY - 0.006 * S, 0],
        [rBotH - 0.012 * S, L.baseY + hBotY, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.019 * S, 0.022 * S, 0.024 * S, 0.023 * S, 0.021 * S, 0.019 * S], 16, 8, {
        profile: 'strap', aspect: 1.45, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('mug_handle_arc', handleGeo, matDarkWood)));
    handleGeo.dispose();

    const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.042 * S, 0.006 * S, 2, 2.3));
    const mountTop = makeMesh('mug_handle_mount_top', mountGeo, matIron);
    mountTop.position.set(rTopH + 0.008 * S, L.baseY + hTopY, 0);
    animGroup.add(mountTop);

    const mountBot = makeMesh('mug_handle_mount_bot', mountGeo, matIron);
    mountBot.position.set(rBotH + 0.008 * S, L.baseY + hBotY, 0);
    animGroup.add(mountBot);
    mountGeo.dispose();

    const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.032 * S, 0.004 * S, 2, 2.4));
    const thumbRest = makeMesh('mug_thumb_rest', thumbGeo, matBrass);
    thumbRest.position.set(rTopH + L.handleReachX * 0.52, L.baseY + hTopY + 0.024 * S, 0);
    thumbRest.rotation.z = -0.32;
    animGroup.add(thumbRest);
    thumbGeo.dispose();

    // 7. Frothy Multi-Lobe Foam Crown & Asymmetric Overflow Drips
    const foamBaseY = L.baseY + L.mugH + 0.004 * S;
    const mainFoamGeo = makeSmoothBlob(0.088 * L.foamScale, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2,
        scaleX: 1.18, scaleY: 0.72 + 0.25 * foamLevel, scaleZ: 1.16, seed: 11
    });
    const mainFoam = markNamedPart(makeMesh('mug_foam_main', mainFoamGeo, matFoam));
    mainFoam.position.set(-0.008 * S, foamBaseY + 0.024 * L.foamScale, 0.006 * S);
    animGroup.add(mainFoam);
    mainFoamGeo.dispose();

    const puffSpecs = [
        [-0.052, 0.018, 0.046, 0.056, 21],
        [0.048, 0.016, 0.044, 0.052, 31],
        [-0.044, 0.014, -0.048, 0.054, 41],
        [0.042, 0.012, -0.044, 0.048, 51],
        [-0.016, 0.048 * foamLevel, -0.006, 0.058, 61],
        [-0.068, 0.004, 0.012, 0.044, 71]
    ];
    for (let pi = 0; pi < puffSpecs.length; pi++) {
        const [px, py, pz, pr, pSeed] = puffSpecs[pi];
        const pGeo = makeSmoothBlob(pr * L.foamScale, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.5, scaleX: 1.08, scaleY: 0.88, scaleZ: 1.05, seed: pSeed });
        const puff = makeMesh(`mug_foam_puff_${pi + 1}`, pGeo, matFoam);
        puff.position.set(px * S, foamBaseY + py * S, pz * S);
        puff.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
        animGroup.add(puff);
        pGeo.dispose();
    }

    // Asymmetric spilling foam drips hugging the front-left barrel contour
    const dripAngles = [2.15, 2.55, -2.55];
    const dripDrops = [0.40 * foamLevel, 0.28 * foamLevel, 0.22 * foamLevel];
    for (let di = 0; di < dripAngles.length; di++) {
        const ang = dripAngles[di];
        const c = Math.cos(ang), s = Math.sin(ang);
        const dropH = L.mugH * dripDrops[di];
        const dPts = [];
        const dRadii = [];
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const yLocal = L.mugH + 0.008 * S - t * dropH;
            const rSurf = (k === 0 ? L.rTop + 0.004 * S : evalBarrelR(Math.min(L.mugH, yLocal)) + 0.013 * S);
            dPts.push([c * rSurf, L.baseY + yLocal, s * rSurf]);
            const rad = t > 0.82 ? 0.017 * L.foamScale : (0.018 - t * 0.005) * L.foamScale;
            dRadii.push(rad);
        }
        const dripGeo = makeTaperedTube(dPts, dRadii, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh(`mug_foam_drip_${di + 1}`, dripGeo, matFoam));
        dripGeo.dispose();
    }

    // 8. Front Heraldic Tavern Crest Plaque + 256px Canvas Decal (when enabled)
    if (L.hasCoasterAndCrest) {
        const crestY = L.mugH * 0.49;
        const rFront = evalBarrelR(crestY);

        const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.098 * S, 0.016 * S, 0.018 * S, 2, 2.5));
        const bezelMesh = markNamedPart(makeMesh('mug_crest_bezel', bezelGeo, matBrass));
        bezelMesh.position.set(0, L.baseY + crestY, rFront + 0.006 * S);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const plaqueGeo = makeRoundedBox(0.082 * S, 0.082 * S, 0.012 * S, 0.014 * S, 2, 2.4);
        const plaqueMesh = makeMesh('mug_crest_plaque', plaqueGeo, matDarkWood);
        plaqueMesh.position.set(0, L.baseY + crestY, rFront + 0.012 * S);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('mug_crest_decal', plaqueMesh, matCrestDecal, [0.072 * S, 0.072 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 9. Standard Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.baseY + L.mugH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [L.handleGripX, L.baseY + L.mugH * 0.49, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_beer_mug_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}