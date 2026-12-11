// Asset: bouncy_giant_mushroom | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama (with prismatic cap_bounce_pivot)
// Direction: vinyl_chibi miniature fairytale bounce-pad mushroom with bioluminescent night mode

export const meta = {
    id: 'bouncy_giant_mushroom',
    name: 'Bouncy Giant Mushroom',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bounce_pad', 'nature_landmark', 'bioluminescent_night', 'platformer_spring'],
    sceneTags: ['mushroom', 'bouncy', 'giant', 'fairytale', 'candy', 'nature', 'platformer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_toadstool', options: ['crimson_toadstool', 'pastel_berry', 'biolum_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.2 },
        capDiameter: { type: 'number', group: 'proportion', default: 3.2, min: 2.4, max: 4.0, step: 0.2 },
        hasMiniCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Bounce Cap', values: { colorway: 'crimson_toadstool', accentColor: '', stalkHeight: 2.2, capDiameter: 3.2, hasMiniCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Toadstool', values: { colorway: 'pastel_berry', accentColor: '', stalkHeight: 1.6, capDiameter: 2.4, hasMiniCluster: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Mega Trampoline Cap', values: { colorway: 'crimson_toadstool', accentColor: '', stalkHeight: 2.8, capDiameter: 4.0, hasMiniCluster: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Spore', values: { colorway: 'biolum_cyan', accentColor: '#00E5FF', stalkHeight: 2.4, capDiameter: 3.4, hasMiniCluster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Slender Berry', values: { colorway: 'pastel_berry', accentColor: '#FF8A80', stalkHeight: 2.6, capDiameter: 2.8, hasMiniCluster: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_lollipop_tree', 'fairy_lantern_stump', 'sugar_crystal_cluster', 'mossy_stepping_toadstools'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, smooth01, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_toadstool', 'pastel_berry', 'biolum_cyan'], 'crimson_toadstool');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkHeight = clamp(options.stalkHeight, 1.6, 2.8, 2.2);
    const capDiameter = clamp(options.capDiameter, 2.4, 4.0, 3.2);
    const hasMiniCluster = options.hasMiniCluster !== undefined ? Boolean(options.hasMiniCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stalkHeight, capDiameter, hasMiniCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_toadstool: {
            cap: '#E54255', capDeep: '#B8283C', spot: '#FFF5E1', stalk: '#F6E8CE',
            gill: '#EAD3B3', moss: '#52A84A', earth: '#6D5441', stone: '#868D98',
            vine: '#3B8A4E', glow: '#FFBE42'
        },
        pastel_berry: {
            cap: '#E86CA8', capDeep: '#BC4782', spot: '#FFF7FA', stalk: '#F7ECE6',
            gill: '#E9D2DC', moss: '#5EB47A', earth: '#745B56', stone: '#8E8A99',
            vine: '#429B6B', glow: '#FF8AD4'
        },
        biolum_cyan: {
            cap: '#3B63D4', capDeep: '#27439E', spot: '#D7F9FF', stalk: '#E6EFF8',
            gill: '#B9D6EC', moss: '#3B9682', earth: '#4E5868', stone: '#6D7A8C',
            vine: '#2C8B84', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_toadstool;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rCapVal = (capDiameter * 0.5) * S;
    const rPlinthVal = Math.max(1.38 * S, rCapVal * 0.78);
    const plinthHVal = 0.28 * S;
    const stalkHVal = stalkHeight * S;
    const capHVal = Math.max(0.95 * S, rCapVal * 0.68);
    const capPivotYVal = plinthHVal * 0.82 + stalkHVal;

    const L = strictLayout({
        S,
        hasMiniCluster,
        rPlinth: rPlinthVal,
        plinthH: plinthHVal,
        stalkBaseY: plinthHVal * 0.68,
        stalkH: stalkHVal,
        rStalkBase: Math.min(0.68 * S, rCapVal * 0.38),
        rStalkMid: Math.min(0.42 * S, rCapVal * 0.24),
        rStalkTop: Math.min(0.46 * S, rCapVal * 0.27),
        rCap: rCapVal,
        capH: capHVal,
        capPivotY: capPivotYVal,
        capTopLocalY: capHVal
    });

    const matEarth = makeMat('mat_mush_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, aoMode: 'warm'
    });
    const matMoss = makeMat('mat_mush_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStone = makeMat('mat_mush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matStalk = makeMat('mat_mush_stalk', 'organic_skin', {
        color: pal.stalk, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matGill = makeMat('mat_mush_gill', 'secondary_trim', {
        color: pal.gill, roughness: 0.68, metalness: 0.02
    });
    const matCap = makeMat('mat_mush_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.36, clearcoatRoughness: 0.28, aoMode: 'warm'
    });
    const matSpot = makeMat('mat_mush_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.44, metalness: 0.02
    });
    const matVine = makeMat('mat_mush_vine', 'cloth_accent', {
        color: pal.vine, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matBrass = makeMat('mat_mush_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_mush_dew', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.68, depthWrite: false
    });
    const matGlow = makeMat('mat_mush_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.32] });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, baseColor: pal.vine, tipColor: pal.moss
    });
    const matGrassCard = makeMat('mat_mush_grass_card', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35,
        roughness: 0.82, metalness: 0.02, side: THREE.DoubleSide
    });

    const crestMat = makeCanvasDecal('mat_mush_bounce_crest', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.44;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fillStyle = pal.capDeep;
        ctx2d.fill();
        ctx2d.lineWidth = w * 0.042;
        ctx2d.strokeStyle = pal.spot;
        ctx2d.stroke();

        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.68, 0, Math.PI * 2);
        ctx2d.setLineDash([w * 0.045, w * 0.028]);
        ctx2d.lineWidth = w * 0.024;
        ctx2d.strokeStyle = glowHex;
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        ctx2d.fillStyle = pal.spot;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
            const rr = i % 2 === 0 ? rMax * 0.42 : rMax * 0.18;
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_toadstool;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mush_earth) matByName.mat_mush_earth.color.set(p.earth);
        if (matByName.mat_mush_moss) matByName.mat_mush_moss.color.set(p.moss);
        if (matByName.mat_mush_stone) matByName.mat_mush_stone.color.set(p.stone);
        if (matByName.mat_mush_stalk) matByName.mat_mush_stalk.color.set(p.stalk);
        if (matByName.mat_mush_gill) matByName.mat_mush_gill.color.set(p.gill);
        if (matByName.mat_mush_cap) matByName.mat_mush_cap.color.set(p.cap);
        if (matByName.mat_mush_spot) matByName.mat_mush_spot.color.set(p.spot);
        if (matByName.mat_mush_vine) matByName.mat_mush_vine.color.set(p.vine);
        if (matByName.mat_mush_glow) {
            matByName.mat_mush_glow.color.set(g);
            setDayEmissive(matByName.mat_mush_glow, g, 0.20);
            setNightEmissive(matByName.mat_mush_glow, g, 1.48);
        }
    });

    // ---- 1. Grounded Mossy Diorama Plinth ----
    const segRound = lodSeg(22, 14);
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth * 1.0, L.plinthH * 0.22],
        [L.rPlinth * 0.96, L.plinthH * 0.62],
        [L.rPlinth * 0.86, L.plinthH * 0.82],
        [0, L.plinthH * 0.82]
    ];
    const plinthBase = markNamedPart(makeMesh('mushroom_plinth_base', makeLatheProfile(plinthPts, segRound), matEarth));
    animGroup.add(plinthBase);

    const mossPts = [
        [0, L.plinthH * 0.72],
        [L.rPlinth * 0.89, L.plinthH * 0.72],
        [L.rPlinth * 0.92, L.plinthH * 0.86],
        [L.rPlinth * 0.82, L.plinthH * 1.04],
        [L.rPlinth * 0.54, L.plinthH * 1.14],
        [0, L.plinthH * 1.18]
    ];
    const mossCap = markNamedPart(makeMesh('mushroom_moss_mound', makeLatheProfile(mossPts, segRound), matMoss));
    animGroup.add(mossCap);

    // ---- 2. Accordion Springy Stalk & Annulus Skirt ----
    const stalkTopY = L.capPivotY + 0.08 * S;
    const evalStalkRadius = (yVal) => {
        const t = clamp((yVal - L.stalkBaseY) / Math.max(0.01, stalkTopY - L.stalkBaseY), 0, 1, 0);
        const rootFlare = L.rStalkBase * Math.pow(1 - t, 2.2) * 0.62;
        const baseTaper = L.rStalkBase * 0.62 * (1 - t) + L.rStalkTop * t;
        const waistPinch = -0.05 * S * Math.sin(t * Math.PI);
        const bounceRib = 0.042 * S * Math.sin(t * Math.PI * 5.0) * Math.pow(Math.sin(t * Math.PI), 0.75);
        return Math.max(0.18 * S, baseTaper + rootFlare + waistPinch + bounceRib);
    };

    const stalkPts = [[0, L.stalkBaseY]];
    const stalkSteps = 18;
    for (let i = 0; i <= stalkSteps; i++) {
        const u = i / stalkSteps;
        const yVal = L.stalkBaseY + u * (stalkTopY - L.stalkBaseY);
        stalkPts.push([evalStalkRadius(yVal), yVal]);
    }
    stalkPts.push([0, stalkTopY]);
    const stalkMesh = markNamedPart(makeMesh('mushroom_stalk', makeLatheProfile(stalkPts, segRound), matStalk));
    animGroup.add(stalkMesh);

    const skirtY = L.stalkBaseY + L.stalkH * 0.74;
    const rSkirtCore = evalStalkRadius(skirtY);
    const skirtPts = [
        [0, skirtY - 0.16 * S],
        [rSkirtCore * 0.88, skirtY - 0.16 * S],
        [rSkirtCore * 1.52, skirtY - 0.18 * S],
        [rSkirtCore * 1.62, skirtY - 0.09 * S],
        [rSkirtCore * 1.38, skirtY + 0.02 * S],
        [rSkirtCore * 1.06, skirtY + 0.10 * S],
        [0, skirtY + 0.10 * S]
    ];
    const annulusMesh = markNamedPart(makeMesh('mushroom_annulus_skirt', makeLatheProfile(skirtPts, segRound), matSpot));
    animGroup.add(annulusMesh);

    // ---- 3. Bouncy Cap Assembly on Zeroed Prismatic Pivot ----
    const capBouncePivot = mountPivotAtLocal('cap_bounce_pivot', animGroup, [0, L.capPivotY, 0], {
        role: 'bounce_pad',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [-0.28 * S, 0.12 * S] },
        defaultOpenRatio: 0,
        idleMotion: { bobAmpMeters: 0.025 * S, bobHz: 0.9 }
    });

    const evalCapDome = (uVal) => {
        const u = clamp(uVal, 0, 1, 0);
        const theta = u * Math.PI * 0.5;
        const r = L.rCap * Math.pow(Math.sin(theta), 0.88);
        const y = 0.09 * S + (L.capH - 0.09 * S) * Math.pow(Math.cos(theta), 0.82);
        return [r, y];
    };

    const capPts = [
        [0, -0.02 * S],
        [L.rStalkTop * 0.84, -0.02 * S],
        [L.rCap * 0.72, -0.04 * S],
        [L.rCap * 0.86, -0.10 * S],
        [L.rCap * 0.96, -0.06 * S],
        [L.rCap * 1.0, 0.02 * S]
    ];
    const domeSteps = 14;
    for (let i = domeSteps; i >= 0; i--) {
        capPts.push(evalCapDome(i / domeSteps));
    }
    const capDome = markNamedPart(makeMesh('mushroom_cap_dome', makeLatheProfile(capPts, lodSeg(26, 16)), matCap));
    capBouncePivot.add(capDome);

    const gillBedPts = [
        [0, -0.05 * S],
        [L.rCap * 0.82, -0.05 * S],
        [L.rCap * 0.80, 0.03 * S],
        [0, 0.03 * S]
    ];
    const gillBed = makeMesh('mushroom_gill_bed', makeLatheProfile(gillBedPts, segRound), matGill);
    capBouncePivot.add(gillBed);

    const gillCount = 12;
    const gillLen = L.rCap * 0.58;
    const gillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.11 * S, gillLen, 0.018 * S, 1, 2.5));
    const gillMidR = L.rStalkTop * 0.82 + gillLen * 0.44;
    for (let i = 0; i < gillCount; i++) {
        const ang = (i / gillCount) * Math.PI * 2;
        const gm = makeMesh(`mushroom_gill_${i + 1}`, gillGeo, matGill);
        gm.position.set(Math.sin(ang) * gillMidR, -0.045 * S, Math.cos(ang) * gillMidR);
        gm.rotation.y = ang;
        capBouncePivot.add(gm);
    }
    gillGeo.dispose();

    // ---- 4. Surface-Aligned Cushion Spots & Top Bounce Crest ----
    const spotLayouts = [
        [0.34, 0.35, 0.24], [0.38, 1.72, 0.20], [0.36, 3.05, 0.22], [0.40, 4.55, 0.21],
        [0.64, 0.95, 0.27], [0.68, 2.28, 0.23], [0.66, 3.68, 0.26], [0.65, 5.15, 0.24],
        [0.86, 0.18, 0.18], [0.85, 1.55, 0.17], [0.87, 2.95, 0.19], [0.86, 4.35, 0.18]
    ];
    const upAxisVec = new THREE.Vector3(0, 1, 0);
    const normVec = new THREE.Vector3();
    for (const [idx, spec] of spotLayouts.entries()) {
        const [uSpot, azSpot, rFactor] = spec;
        const [r0, y0] = evalCapDome(uSpot);
        const [rPrev, yPrev] = evalCapDome(Math.max(0.01, uSpot - 0.02));
        const [rNext, yNext] = evalCapDome(Math.min(0.99, uSpot + 0.02));
        const dr = rNext - rPrev;
        const dy = yNext - yPrev;
        const nLen = Math.hypot(dr, dy) || 1;
        const nR = -dy / nLen;
        const nY = dr / nLen;
        const rSpot = L.rCap * rFactor;
        const hSpot = rSpot * 0.36;
        const spotPts = [
            [0, -0.03 * S],
            [rSpot * 0.96, -0.03 * S],
            [rSpot, 0.01 * S],
            [rSpot * 0.84, hSpot * 0.65],
            [rSpot * 0.45, hSpot * 0.95],
            [0, hSpot]
        ];
        const spotMesh = makeMesh(`mushroom_spot_${idx + 1}`, makeLatheProfile(spotPts, lodSeg(14, 10)), matSpot);
        spotMesh.position.set(r0 * Math.cos(azSpot), y0, r0 * Math.sin(azSpot));
        normVec.set(nR * Math.cos(azSpot), nY, nR * Math.sin(azSpot)).normalize();
        spotMesh.quaternion.setFromUnitVectors(upAxisVec, normVec);
        capBouncePivot.add(spotMesh);
    }

    mountSurfaceDecal('mushroom_top_emblem', capDome, crestMat, [L.rCap * 0.62, L.rCap * 0.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.012 * S, conformToSurface: 'auto', parent: capBouncePivot
    });

    // ---- 5. Bioluminescent Under-Rim Spore Beads & Morning Dewdrops ----
    const sporeGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.25 });
    const sporeCount = 6;
    for (let i = 0; i < sporeCount; i++) {
        const ang = (i / sporeCount) * Math.PI * 2 + 0.25;
        const rSpore = L.rCap * 0.78;
        const bead = makeMesh(`spore_glow_bead_${i + 1}`, sporeGeo, matGlow, false);
        bead.position.set(Math.cos(ang) * rSpore, -0.095 * S, Math.sin(ang) * rSpore);
        capBouncePivot.add(bead);
    }
    sporeGeo.dispose();

    const dewGeo = makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleY: 1.15 });
    for (const [di, azDew] of [0.65, 2.55, 4.90].entries()) {
        const [rDew, yDew] = evalCapDome(0.94);
        const dew = makeMesh(`cap_dewdrop_${di + 1}`, dewGeo, matDew, false);
        dew.position.set(Math.cos(azDew) * (rDew + 0.01 * S), yDew - 0.02 * S, Math.sin(azDew) * (rDew + 0.01 * S));
        capBouncePivot.add(dew);
    }
    dewGeo.dispose();

    // ---- 6. Hero Asymmetry: Spiraling Stem Vine & Hanging Dewdrop Lantern ----
    const vineY0 = L.stalkBaseY + L.stalkH * 0.14;
    const vineY1 = L.stalkBaseY + L.stalkH * 0.68;
    const vineGeo = wrapRibbonOnSurface(evalStalkRadius, vineY0, vineY1, {
        turns: 1.35, samples: 44, thickness: 0.055 * S, width: 0.075 * S,
        embed: 0.016 * S, startDeg: 35, profile: 'round'
    });
    const vineMesh = markNamedPart(makeMesh('stem_vine_coil', vineGeo, matVine));
    animGroup.add(vineMesh);

    const hookY = L.stalkBaseY + L.stalkH * 0.64;
    const hookAz = 0.58;
    const rHookBase = evalStalkRadius(hookY) - 0.03 * S;
    const rHookTip = evalStalkRadius(hookY) + 0.42 * S;
    const hx0 = Math.cos(hookAz) * rHookBase, hz0 = Math.sin(hookAz) * rHookBase;
    const hx1 = Math.cos(hookAz) * (rHookTip * 0.72), hz1 = Math.sin(hookAz) * (rHookTip * 0.72);
    const hx2 = Math.cos(hookAz) * rHookTip, hz2 = Math.sin(hookAz) * rHookTip;
    const hookGeo = makeTaperedTube([
        [hx0, hookY - 0.06 * S, hz0],
        [hx1, hookY + 0.09 * S, hz1],
        [hx2, hookY + 0.04 * S, hz2],
        [hx2, hookY - 0.05 * S, hz2]
    ], [0.036 * S, 0.030 * S, 0.024 * S, 0.018 * S], 14, 8);
    const hookMesh = markNamedPart(makeMesh('fairy_lantern_hook', hookGeo, matBrass));
    animGroup.add(hookMesh);

    const lanternTopY = hookY - 0.24 * S;
    makeStrutBetween('fairy_lantern_chain', [hx2, hookY - 0.04 * S, hz2], [hx2, lanternTopY + 0.06 * S, hz2], 0.012 * S, matBrass, {
        parent: animGroup, embed: 0.018 * S
    });
    const lCapGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.14 * S, 0.03 * S], [0.07 * S, 0.08 * S], [0, 0.09 * S]
    ], 14);
    const lCap = makeMesh('fairy_lantern_cap', lCapGeo, matBrass);
    lCap.position.set(hx2, lanternTopY, hz2);
    const lOrb = markNamedPart(makeMesh('fairy_lantern_orb', makeSmoothBlob(0.115 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleY: 1.25 }), matGlow, false));
    lOrb.position.set(hx2, lanternTopY - 0.11 * S, hz2);
    animGroup.add(lCap, lOrb);

    // ---- 7. Structural Toggle: Mini Bouncy Cluster, Stepping Stones & Grass ----
    if (hasMiniCluster) {
        const miniSpecs = [
            { tag: 'l_front', ang: 2.38, dist: L.rPlinth * 0.56, h: 0.62 * S, rCapMini: 0.40 * S, tiltZ: 0.12, tiltX: 0.07 },
            { tag: 'r_back', ang: -1.18, dist: L.rPlinth * 0.58, h: 0.50 * S, rCapMini: 0.33 * S, tiltZ: -0.10, tiltX: -0.09 }
        ];
        for (const ms of miniSpecs) {
            const mx = Math.cos(ms.ang) * ms.dist;
            const mz = Math.sin(ms.ang) * ms.dist;
            const mBaseY = L.plinthH * 0.84;

            const mStalkPts = [
                [0, 0],
                [ms.rCapMini * 0.42, 0],
                [ms.rCapMini * 0.30, ms.h * 0.48],
                [ms.rCapMini * 0.28, ms.h],
                [0, ms.h]
            ];
            const mStalk = makeMesh(`mini_mush_stalk_${ms.tag}`, makeLatheProfile(mStalkPts, 14), matStalk);
            mStalk.position.set(mx, mBaseY, mz);
            mStalk.rotation.set(ms.tiltX, ms.ang, ms.tiltZ);
            animGroup.add(mStalk);

            const mCapPts = [
                [0, -0.02 * S],
                [ms.rCapMini * 0.86, -0.02 * S],
                [ms.rCapMini, 0.04 * S],
                [ms.rCapMini * 0.78, ms.rCapMini * 0.52],
                [ms.rCapMini * 0.36, ms.rCapMini * 0.74],
                [0, ms.rCapMini * 0.78]
            ];
            const mCap = markNamedPart(makeMesh(`mini_mush_cap_${ms.tag}`, makeLatheProfile(mCapPts, 16), matCap));
            mCap.position.set(mx - Math.sin(ms.tiltZ) * ms.h * 0.92, mBaseY + ms.h * 0.92, mz + Math.sin(ms.tiltX) * ms.h * 0.92);
            mCap.rotation.set(ms.tiltX, ms.ang, ms.tiltZ);
            animGroup.add(mCap);

            for (const [si, sAz] of [0.4, 2.5, 4.6].entries()) {
                const mSpot = makeMesh(`mini_mush_spot_${ms.tag}_${si + 1}`, makeSmoothBlob(ms.rCapMini * 0.22, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.45 }), matSpot);
                const rOff = ms.rCapMini * 0.56;
                mSpot.position.set(
                    mCap.position.x + Math.cos(sAz) * rOff,
                    mCap.position.y + ms.rCapMini * 0.50,
                    mCap.position.z + Math.sin(sAz) * rOff
                );
                animGroup.add(mSpot);
            }
        }

        const pebbleSpecs = [
            { ang: 1.05, dist: L.rPlinth * 0.62, r: 0.22 * S },
            { ang: 3.45, dist: L.rPlinth * 0.64, r: 0.18 * S },
            { ang: -0.25, dist: L.rPlinth * 0.60, r: 0.20 * S }
        ];
        for (const [pi, ps] of pebbleSpecs.entries()) {
            const pMesh = makeMesh(`plinth_pebble_${pi + 1}`, makeSmoothBlob(ps.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.05, seed: 31 + pi }), matStone);
            pMesh.position.set(Math.cos(ps.ang) * ps.dist, L.plinthH * 0.94, Math.sin(ps.ang) * ps.dist);
            pMesh.rotation.y = rand() * Math.PI * 2;
            animGroup.add(pMesh);
        }

        const tuftAngles = [0.22, 1.82, 4.15];
        for (const [ti, tAng] of tuftAngles.entries()) {
            const clump = makeGroundFoliageClump(`plinth_grass_clump_${ti + 1}`, matGrassCard, {
                blades: 6, width: 0.36 * S, height: 0.34 * S, tiltDeg: 24, shadow: false
            });
            const rTuft = L.rPlinth * 0.66;
            clump.position.set(Math.cos(tAng) * rTuft, L.plinthH * 0.88, Math.sin(tAng) * rTuft);
            clump.rotation.y = tAng;
            animGroup.add(clump);
        }
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', capBouncePivot, [0, L.capTopLocalY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'vfx_impact'] });
    addSocket('vfx_emitter', capBouncePivot, [0, L.capTopLocalY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinthBase, mossCap], { name: 'col_mushroom_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(stalkMesh, { name: 'col_mushroom_stalk', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });
    addAutoCollider(capDome, { name: 'col_mushroom_cap', type: 'box', parentNode: capBouncePivot, layer: 'mechanism' });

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