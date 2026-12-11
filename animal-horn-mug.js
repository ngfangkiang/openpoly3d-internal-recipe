// Asset: animal_horn_mug | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted Nordic drinking horn tankard with turned oak foot, riveted brass bands, leather-wrapped handle, and frothy mead cap.

export const meta = {
    id: 'animal_horn_mug',
    name: 'Animal Horn Mug',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_beverage', 'tavern_prop'],
    sceneTags: ['horn', 'mug', 'tankard', 'mead', 'ale', 'viking', 'tavern', 'food', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_ivory', options: ['nordic_ivory', 'charred_ox', 'ember_dragon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mugHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.02 },
        bandCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasFoamAndCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Mead Horn', values: { colorway: 'nordic_ivory', accentColor: '', mugHeight: 0.34, bandCount: 2, hasFoamAndCharm: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Ale Cup', values: { colorway: 'charred_ox', accentColor: '', mugHeight: 0.26, bandCount: 1, hasFoamAndCharm: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Jarl Feast Tankard', values: { colorway: 'nordic_ivory', accentColor: '', mugHeight: 0.44, bandCount: 3, hasFoamAndCharm: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Runic Tavern Glow', values: { colorway: 'ember_dragon', accentColor: '#FF9E2C', mugHeight: 0.36, bandCount: 2, hasFoamAndCharm: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ironbound Ox Mug', values: { colorway: 'charred_ox', accentColor: '#00E5FF', mugHeight: 0.32, bandCount: 3, hasFoamAndCharm: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['nordic_oak_mead_barrel', 'roasted_boar_platter', 'viking_carved_tavern_table', 'forged_iron_wall_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, inferPropVfxRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_ivory', 'charred_ox', 'ember_dragon'], 'nordic_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mugHeight = clamp(options.mugHeight, 0.26, 0.44, 0.34);
    const bandCount = clampInt(options.bandCount, 1, 3, 2);
    const hasFoamAndCharm = options.hasFoamAndCharm !== undefined ? Boolean(options.hasFoamAndCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, mugHeight, bandCount, hasFoamAndCharm, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'dwarf_veteran'
    });

    const PALETTES = {
        nordic_ivory: { horn: '#E2CFA8', hornDark: '#9A7C54', wood: '#6E4726', metal: '#D4A24C', leather: '#5A3A22', mead: '#C97B18', foam: '#FFF6E5', glow: '#FF9E2C' },
        charred_ox: { horn: '#5B534B', hornDark: '#36302B', wood: '#4D331E', metal: '#98A4B0', leather: '#472B19', mead: '#A84B14', foam: '#F6EBD8', glow: '#00E5FF' },
        ember_dragon: { horn: '#7B342D', hornDark: '#471B18', wood: '#3E2723', metal: '#E0A842', leather: '#3B2318', mead: '#D9641E', foam: '#FFEBD0', glow: '#FF5E3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        mugH: mugHeight * S,
        baseH: 0.054 * S,
        rBase: 0.088 * S,
        rBot: 0.068 * S,
        rTop: 0.098 * S,
        curveX: -0.046 * S,
        curveZ: 0.015 * S,
        ridgeAmp: 0.0036 * S,
        bandThick: 0.0068 * S,
        rLipTube: 0.0115 * S,
        rHandleBase: 0.017 * S,
        rBoss: 0.042 * S,
        bandCount
    });

    const matHorn = makeMat('mat_horn_body', 'organic_skin', {
        color: pal.horn, roughness: 0.42, metalness: 0.04, aoMode: 'warm',
        microTexture: true, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
    });
    const matHornHandle = makeMat('mat_horn_handle', 'secondary_trim', {
        color: pal.hornDark, roughness: 0.48, metalness: 0.04, aoMode: 'warm',
        microTexture: true, microKind: 'horn_bone'
    });
    const matWood = makeMat('mat_oak_base', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, aoMode: 'warm',
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_forged_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, aoMode: 'warm',
        microTexture: true, microKind: 'leather'
    });
    const matMead = makeMat('mat_mead_liquid', 'primary_surface', {
        color: pal.mead, roughness: 0.10, metalness: 0.06, aoMode: 'warm',
        emissive: pal.mead, emissiveIntensity: nightMode ? 0.28 : 0.06,
        dayEmissive: pal.mead, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.34, nightUseAccent: true
    });
    const matFoam = makeMat('mat_mead_foam', 'organic_skin', {
        color: pal.foam, roughness: 0.62, metalness: 0.0, aoMode: 'warm'
    });
    const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_nordic_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B1F16';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.034;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let k = 0; k < 3; k++) {
            const ang = (k * Math.PI * 2) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * r * 0.42;
            const py = cy + Math.sin(ang) * r * 0.42;
            ctx.beginPath();
            ctx.moveTo(cx, cy - r * 0.58);
            ctx.lineTo(px, py);
            ctx.lineTo(cx, cy + r * 0.56);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.32, cy - r * 0.18);
        ctx.lineTo(cx + r * 0.32, cy + r * 0.18);
        ctx.moveTo(cx + r * 0.32, cy - r * 0.18);
        ctx.lineTo(cx - r * 0.32, cy + r * 0.18);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72, w * 0.022, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, clipCircle: true, roughness: 0.32, metalness: 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_horn_body) matByName.mat_horn_body.color.set(p.horn);
        if (matByName.mat_horn_handle) matByName.mat_horn_handle.color.set(p.hornDark);
        if (matByName.mat_oak_base) matByName.mat_oak_base.color.set(p.wood);
        if (matByName.mat_forged_metal) matByName.mat_forged_metal.color.set(p.metal);
        if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
        if (matByName.mat_mead_foam) matByName.mat_mead_foam.color.set(p.foam);
        if (matByName.mat_mead_liquid) {
            matByName.mat_mead_liquid.color.set(p.mead);
            setDayEmissive(matByName.mat_mead_liquid, p.mead, 0.06);
            setNightEmissive(matByName.mat_mead_liquid, g, 0.34);
        }
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(g);
            setDayEmissive(matByName.mat_rune_core, g, 0.28);
            setNightEmissive(matByName.mat_rune_core, g, 1.45);
        }
        if (matByName.mat_nordic_crest_decal) {
            setDayEmissive(matByName.mat_nordic_crest_decal, g, 0.12);
            setNightEmissive(matByName.mat_nordic_crest_decal, g, 0.95);
        }
    });

    const yStart = L.baseH * 0.62;
    const evalSpine = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const hermite = t * t * (3 - 2 * t);
        const y = yStart + t * (L.mugH - yStart);
        const x = L.curveX * hermite;
        const z = L.curveZ * Math.sin(t * Math.PI);
        const ridge = L.ridgeAmp * Math.sin(t * Math.PI * 8.0) * (1.0 - t * 0.62);
        const r = L.rBot + (L.rTop - L.rBot) * Math.pow(t, 0.76) + ridge;
        return { x, y, z, rx: r, rz: r * 0.96 };
    };

    const baseGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase * 1.03, 0.014 * S], [L.rBase * 0.96, 0.032 * S],
        [L.rBot * 1.12, L.baseH], [0, L.baseH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('horn_oak_base', baseGeo, matWood)));
    baseGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH * 0.56], [L.rBot * 1.15, L.baseH * 0.56], [L.rBot * 1.18, L.baseH * 0.95],
        [L.rBot * 1.10, L.baseH + 0.022 * S], [L.rBot * 0.96, L.baseH + 0.022 * S], [0, L.baseH * 0.68]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('horn_base_ferrule', ferruleGeo, matMetal)));
    ferruleGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const stud = makeMesh(`horn_base_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rBase * 0.98, 0.022 * S, Math.sin(a) * L.rBase * 0.98);
        animGroup.add(stud);
    }

    const hornPath = [];
    const hornStations = [];
    const hornSteps = 16;
    for (let i = 0; i <= hornSteps; i++) {
        const u = i / hornSteps;
        const pt = evalSpine(u);
        hornPath.push([pt.x, pt.y, pt.z]);
        hornStations.push({ t: u, profile: 'circle', scaleX: pt.rx, scaleY: pt.rz });
    }
    const hornGeo = makeLoftSurface(hornPath, hornStations, {
        tubularSeg: 20, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('horn_mug_body', hornGeo, matHorn)));
    hornGeo.dispose();

    const topPt = evalSpine(1.0);
    const lipPts = [];
    const lipSegs = 24;
    for (let i = 0; i < lipSegs; i++) {
        const a = (i / lipSegs) * Math.PI * 2;
        lipPts.push([
            topPt.x + Math.cos(a) * (topPt.rx + 0.002 * S),
            L.mugH + 0.006 * S,
            topPt.z + Math.sin(a) * (topPt.rz + 0.002 * S)
        ]);
    }
    const lipGeo = bakeConvexEdgeHighlight(makeTaperedTube(lipPts, L.rLipTube, 24, 10, { closed: true }));
    animGroup.add(markNamedPart(makeMesh('horn_lip_collar', lipGeo, matMetal)));
    lipGeo.dispose();

    const meadGeo = makeLatheProfile([
        [0, L.mugH - 0.012 * S], [topPt.rx * 0.90, L.mugH - 0.012 * S],
        [topPt.rx * 0.91, L.mugH + 0.002 * S], [topPt.rx * 0.55, L.mugH + 0.004 * S], [0, L.mugH + 0.003 * S]
    ], 18, [1, 1, 0.96]);
    const meadMesh = makeMesh('horn_mead_surface', meadGeo, matMead, false);
    meadMesh.position.set(topPt.x, 0, topPt.z);
    animGroup.add(markNamedPart(meadMesh));
    meadGeo.dispose();

    const bandUList = bandCount === 1 ? [0.48] : (bandCount === 2 ? [0.28, 0.72] : [0.23, 0.50, 0.77]);
    const bandHalfDu = 0.062;
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let bi = 0; bi < bandUList.length; bi++) {
        const uMid = bandUList[bi];
        const bPath = [];
        const bStations = [];
        for (let k = 0; k <= 4; k++) {
            const u = Math.max(0.08, Math.min(0.92, uMid - bandHalfDu + (k / 4) * bandHalfDu * 2));
            const sp = evalSpine(u);
            bPath.push([sp.x, sp.y, sp.z]);
            bStations.push({ t: k / 4, profile: 'circle', scaleX: sp.rx + L.bandThick, scaleY: sp.rz + L.bandThick });
        }
        const bandGeo = bakeConvexEdgeHighlight(makeLoftSurface(bPath, bStations, {
            tubularSeg: 6, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
        }));
        animGroup.add(markNamedPart(makeMesh(`horn_metal_band_${bi + 1}`, bandGeo, matMetal)));
        bandGeo.dispose();

        const midSp = evalSpine(uMid);
        for (let ri = 0; ri < 6; ri++) {
            const a = (ri / 6) * Math.PI * 2 + Math.PI / 6;
            const riv = makeMesh(`horn_band_${bi + 1}_rivet_${ri + 1}`, rivetGeo, matMetal);
            riv.position.set(
                midSp.x + Math.cos(a) * (midSp.rx + L.bandThick + 0.002 * S),
                midSp.y,
                midSp.z + Math.sin(a) * (midSp.rz + L.bandThick + 0.002 * S)
            );
            animGroup.add(riv);
        }

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.3));
        const clasp = makeMesh(`horn_rear_clasp_${bi + 1}`, claspGeo, matMetal);
        clasp.position.set(midSp.x, midSp.y, midSp.z - (midSp.rz + L.bandThick + 0.004 * S));
        animGroup.add(clasp);
        claspGeo.dispose();
    }
    studGeo.dispose();
    rivetGeo.dispose();

    const bossSp = evalSpine(0.50);
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 1.08, 0], [L.rBoss * 1.05, 0.009 * S], [L.rBoss * 0.94, 0.014 * S], [0, 0.014 * S]
    ], 18));
    bossGeo.rotateX(Math.PI * 0.5);
    const bossMesh = makeMesh('horn_front_boss_plate', bossGeo, matMetal);
    bossMesh.position.set(bossSp.x, bossSp.y, bossSp.z + bossSp.rz + L.bandThick - 0.002 * S);
    animGroup.add(markNamedPart(bossMesh));
    bossGeo.dispose();

    mountSurfaceDecal('horn_front_crest_decal', bossMesh, matCrestDecal, [L.rBoss * 1.66, L.rBoss * 1.66], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [topPt.x, L.mugH + 0.006 * S, topPt.z + topPt.rz + L.rLipTube + 0.006 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const gemBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4));
    corePivot.add(makeMesh('horn_lip_gem_bezel', gemBezelGeo, matMetal));
    gemBezelGeo.dispose();
    const gemRaw = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    gemRaw.scale(0.95, 1.15, 0.72);
    const gemGeo = bakeConvexEdgeHighlight(gemRaw);
    const gemMesh = makeMesh('horn_lip_rune_gem', gemGeo, matRuneCore, false);
    gemMesh.position.set(0, 0, 0.006 * S);
    corePivot.add(markNamedPart(gemMesh));
    gemGeo.dispose();

    const hTopSp = evalSpine(0.76);
    const hMidSp = evalSpine(0.52);
    const hBotSp = evalSpine(0.24);
    const hOuterX = hMidSp.x + hMidSp.rx + 0.088 * S;
    const handlePts = [
        [hTopSp.x + hTopSp.rx - 0.014 * S, hTopSp.y, hTopSp.z],
        [hTopSp.x + hTopSp.rx + 0.048 * S, hTopSp.y + 0.014 * S, hTopSp.z],
        [hOuterX, hMidSp.y + 0.034 * S, hMidSp.z],
        [hOuterX - 0.006 * S, hMidSp.y - 0.028 * S, hMidSp.z],
        [hBotSp.x + hBotSp.rx + 0.042 * S, hBotSp.y - 0.008 * S, hBotSp.z],
        [hBotSp.x + hBotSp.rx - 0.014 * S, hBotSp.y + 0.004 * S, hBotSp.z]
    ];
    const handleRadii = [L.rHandleBase * 1.18, L.rHandleBase * 1.05, L.rHandleBase * 0.94, L.rHandleBase * 0.92, L.rHandleBase * 1.02, L.rHandleBase * 1.14];
    const handleGeo = makeTaperedTube(handlePts, handleRadii, 18, 10, { normalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('horn_handle_arch', handleGeo, matHornHandle)));
    handleGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.042 * S, 0.006 * S, 2, 2.3));
    const lugTop = makeMesh('horn_handle_lug_top', lugGeo, matMetal);
    lugTop.position.set(hTopSp.x + hTopSp.rx + 0.004 * S, hTopSp.y, hTopSp.z);
    animGroup.add(markNamedPart(lugTop));
    const lugBot = makeMesh('horn_handle_lug_bot', lugGeo, matMetal);
    lugBot.position.set(hBotSp.x + hBotSp.rx + 0.004 * S, hBotSp.y + 0.002 * S, hBotSp.z);
    animGroup.add(markNamedPart(lugBot));
    lugGeo.dispose();

    const spurGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.020 * S, 0.026 * S, 0.006 * S, 2, 2.4));
    const spurMesh = makeMesh('horn_handle_thumb_rest', spurGeo, matMetal);
    spurMesh.position.set(hTopSp.x + hTopSp.rx + 0.052 * S, hTopSp.y + 0.028 * S, hTopSp.z);
    spurMesh.rotation.z = -0.32;
    animGroup.add(spurMesh);
    spurGeo.dispose();

    for (let wi = 0; wi < 4; wi++) {
        const f = wi / 3;
        const wy = (hMidSp.y + 0.026 * S) - f * 0.052 * S;
        const wx = hOuterX - f * 0.005 * S;
        const wrapGeo = makeRoundedBox(0.040 * S, 0.015 * S, 0.040 * S, 0.006 * S, 2, 2.3);
        const wrapMesh = makeMesh(`horn_handle_leather_wrap_${wi + 1}`, wrapGeo, matLeather);
        wrapMesh.position.set(wx, wy, hMidSp.z);
        wrapMesh.rotation.z = -0.14 + (rand() - 0.5) * 0.06;
        animGroup.add(wrapMesh);
        wrapGeo.dispose();
    }

    if (hasFoamAndCharm) {
        const crownGeo = makeSmoothBlob(topPt.rx * 0.72, { wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.8, scaleX: 1.05, scaleY: 0.44, scaleZ: 0.98, seed: 11 });
        const crownMesh = makeMesh('horn_foam_crown', crownGeo, matFoam);
        crownMesh.position.set(topPt.x, L.mugH + 0.020 * S, topPt.z);
        animGroup.add(markNamedPart(crownMesh));
        crownGeo.dispose();

        const puffSpecs = [
            [0.48, 0.46, 0.024, 0.36],
            [-0.56, 0.34, 0.026, 0.40],
            [-0.44, -0.48, 0.022, 0.34],
            [0.36, -0.52, 0.020, 0.32],
            [-0.08, 0.58, 0.022, 0.35]
        ];
        for (let pi = 0; pi < puffSpecs.length; pi++) {
            const [px, pz, pyOff, pr] = puffSpecs[pi];
            const pGeo = makeSmoothBlob(topPt.rx * pr, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.1, scaleX: 1.08, scaleY: 0.78, scaleZ: 1.02, seed: 31 + pi * 7 });
            const puff = makeMesh(`horn_foam_puff_${pi + 1}`, pGeo, matFoam);
            puff.position.set(topPt.x + topPt.rx * px, L.mugH + pyOff * S, topPt.z + topPt.rz * pz);
            puff.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
            animGroup.add(puff);
            pGeo.dispose();
        }

        const drip1Pts = [
            [topPt.x - topPt.rx * 0.58, L.mugH + 0.016 * S, topPt.z + topPt.rz * 0.76],
            [topPt.x - topPt.rx * 0.66, L.mugH + 0.002 * S, topPt.z + topPt.rz * 0.88],
            [topPt.x - topPt.rx * 0.64, L.mugH - 0.036 * S, topPt.z + topPt.rz * 0.86],
            [topPt.x - topPt.rx * 0.60, L.mugH - 0.064 * S, topPt.z + topPt.rz * 0.80]
        ];
        const drip1Geo = makeTaperedTube(drip1Pts, [0.013 * S, 0.011 * S, 0.008 * S, 0.011 * S], 12, 8);
        animGroup.add(makeMesh('horn_foam_drip_1', drip1Geo, matFoam));
        drip1Geo.dispose();

        const drip2Pts = [
            [topPt.x - topPt.rx * 0.86, L.mugH + 0.014 * S, topPt.z + topPt.rz * 0.24],
            [topPt.x - topPt.rx * 0.98, L.mugH - 0.004 * S, topPt.z + topPt.rz * 0.26],
            [topPt.x - topPt.rx * 0.96, L.mugH - 0.042 * S, topPt.z + topPt.rz * 0.24]
        ];
        const drip2Geo = makeTaperedTube(drip2Pts, [0.011 * S, 0.008 * S, 0.010 * S], 10, 8);
        animGroup.add(makeMesh('horn_foam_drip_2', drip2Geo, matFoam));
        drip2Geo.dispose();

        const charmAnchorX = hBotSp.x + hBotSp.rx + 0.038 * S;
        const charmAnchorY = hBotSp.y - 0.006 * S;
        const charmAnchorZ = hBotSp.z + 0.016 * S;
        const cordPts = [
            [hBotSp.x + hBotSp.rx + 0.022 * S, hBotSp.y + 0.004 * S, hBotSp.z + 0.008 * S],
            [charmAnchorX, charmAnchorY - 0.012 * S, charmAnchorZ],
            [charmAnchorX + 0.006 * S, Math.max(0.036 * S, charmAnchorY - 0.032 * S), charmAnchorZ + 0.004 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 8, 6);
        animGroup.add(makeMesh('horn_charm_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const charmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.010 * S, 0.004 * S, 2, 2.3));
        const charmMesh = makeMesh('horn_bone_charm', charmGeo, matHorn);
        charmMesh.position.set(charmAnchorX + 0.006 * S, Math.max(0.030 * S, charmAnchorY - 0.042 * S), charmAnchorZ + 0.004 * S);
        charmMesh.rotation.set(0.10, 0.35, -0.14);
        animGroup.add(markNamedPart(charmMesh));
        charmGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.mugH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [hOuterX, hMidSp.y, hMidSp.z], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_horn_mug_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}