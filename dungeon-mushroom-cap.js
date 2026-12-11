// Asset: dungeon_mushroom_cap | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'dungeon_mushroom_cap',
    name: 'Dungeon Mushroom Cap',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_glow', 'surface_scatter', 'equippable_sockets'],
    sceneTags: ['mushroom', 'dungeon', 'fungi', 'bioluminescent', 'cave', 'scatter', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_spore', options: ['amethyst_spore', 'abyssal_cyan', 'crimson_toadstool'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capSpread: { type: 'number', group: 'proportion', default: 0.74, min: 0.56, max: 0.92, step: 0.06 },
        sproutCount: { type: 'integer', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        hasRuneStone: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amethyst Spore Cap', values: { colorway: 'amethyst_spore', accentColor: '', capSpread: 0.74, sproutCount: 3, hasRuneStone: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solo Cave Button', values: { colorway: 'amethyst_spore', accentColor: '', capSpread: 0.56, sproutCount: 0, hasRuneStone: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Giant Toadstool Grove', values: { colorway: 'crimson_toadstool', accentColor: '', capSpread: 0.92, sproutCount: 4, hasRuneStone: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Abyssal Glow Cap', values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', capSpread: 0.80, sproutCount: 3, hasRuneStone: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Broad Crimson Canopy', values: { colorway: 'crimson_toadstool', accentColor: '#FF9E2C', capSpread: 0.86, sproutCount: 2, hasRuneStone: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['dungeon_crystal_cluster', 'mossy_dungeon_brazier', 'cavern_stalagmite_arch', 'alchemist_spore_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_spore', 'abyssal_cyan', 'crimson_toadstool'], 'amethyst_spore');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capSpread = clamp(options.capSpread, 0.56, 0.92, 0.74);
    const sproutCount = clampInt(options.sproutCount, 0, 4, 3);
    const hasRuneStone = options.hasRuneStone !== undefined ? Boolean(options.hasRuneStone) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, capSpread, sproutCount, hasRuneStone, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_spore: {
            cap: '#6C3BA8', stem: '#EAE0CC', gill: '#C6B4D8',
            earth: '#4A4E59', moss: '#3E7A4B', stone: '#68717D', glow: '#FF3B9A'
        },
        abyssal_cyan: {
            cap: '#24587A', stem: '#DFECEB', gill: '#9ACBD8',
            earth: '#3F4754', moss: '#2E6E64', stone: '#5F6A78', glow: '#00E5FF'
        },
        crimson_toadstool: {
            cap: '#B8333D', stem: '#F2E7D2', gill: '#DFC7A2',
            earth: '#524943', moss: '#4C8244', stone: '#757B84', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_spore;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rMound: Math.max(0.50, capSpread * 0.66) * S,
        moundH: 0.14 * S,
        stemH: 0.62 * S,
        rStemBase: 0.145 * S,
        rStemMid: 0.098 * S,
        rStemTop: 0.118 * S,
        rCap: capSpread * 0.5 * S,
        capH: (0.28 + (capSpread - 0.56) * 0.22) * S,
        veilY: 0.40 * S,
        rVeilOuter: 0.155 * S,
        sproutCount,
        hasRuneStone: hasRuneStone ? 1 : 0
    });

    const matEarth = makeMat('mat_mush_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_mush_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.56
    });
    const matStem = makeMat('mat_mush_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.56, metalness: 0.02, microKind: 'bark', aoBottom: 0.62
    });
    const matCap = makeMat('mat_mush_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.42, metalness: 0.05, surfaceFinish: 'satin', aoBottom: 0.66
    });
    const matGill = makeMat('mat_mush_gill', 'secondary_trim', {
        color: pal.gill, roughness: 0.64, metalness: 0.02, aoBottom: 0.54
    });
    const matStone = makeMat('mat_mush_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matSpot = makeMat('mat_mush_spot', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_mush_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_dungeon_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.26);
        ctx2d.lineTo(cx + w * 0.20, cy + h * 0.16);
        ctx2d.lineTo(cx - w * 0.20, cy + h * 0.16);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - h * 0.02, w * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.22, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_spore;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mush_earth) matByName.mat_mush_earth.color.set(p.earth);
        if (matByName.mat_mush_moss) matByName.mat_mush_moss.color.set(p.moss);
        if (matByName.mat_mush_stem) matByName.mat_mush_stem.color.set(p.stem);
        if (matByName.mat_mush_cap) matByName.mat_mush_cap.color.set(p.cap);
        if (matByName.mat_mush_gill) matByName.mat_mush_gill.color.set(p.gill);
        if (matByName.mat_mush_stone) matByName.mat_mush_stone.color.set(p.stone);
        if (matByName.mat_mush_spot) {
            matByName.mat_mush_spot.color.set(g);
            setDayEmissive(matByName.mat_mush_spot, g, 0.24);
            setNightEmissive(matByName.mat_mush_spot, g, 1.55);
        }
        if (matByName.mat_mush_crystal) {
            matByName.mat_mush_crystal.color.set(g);
            setDayEmissive(matByName.mat_mush_crystal, g, 0.28);
            setNightEmissive(matByName.mat_mush_crystal, g, 1.65);
        }
        if (matByName.mat_dungeon_rune_decal) {
            setDayEmissive(matByName.mat_dungeon_rune_decal, g, 0.26);
            setNightEmissive(matByName.mat_dungeon_rune_decal, g, 1.45);
        }
    });

    const moundPairs = [
        [0, 0],
        [L.rMound * 0.94, 0],
        [L.rMound, L.moundH * 0.34],
        [L.rMound * 0.92, L.moundH * 0.72],
        [L.rMound * 0.68, L.moundH * 0.96],
        [L.rMound * 0.32, L.moundH * 1.04],
        [0, L.moundH * 1.06]
    ];
    const moundMesh = markNamedPart(makeMesh('dungeon_earth_mound', makeLatheProfile(moundPairs, lodSeg(24, 14), [1.04, 1.0, 0.96]), matEarth));
    moundMesh.position.set(0, 0, 0);
    animGroup.add(moundMesh);

    const mossPads = [
        [0.14 * S, 0.10 * S, 0.22 * S, 1.25, 0.34, 1.05],
        [-0.18 * S, -0.08 * S, 0.20 * S, 1.15, 0.32, 1.20],
        [0.04 * S, -0.20 * S, 0.17 * S, 1.10, 0.30, 0.95]
    ];
    for (let i = 0; i < mossPads.length; i++) {
        const [mx, mz, mr, sx, sy, sz] = mossPads[i];
        const mossGeo = makeSmoothBlob(mr, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.11, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + i * 7 });
        const mossMesh = makeMesh(`dungeon_moss_pad_${i + 1}`, mossGeo, matMoss);
        mossMesh.position.set(mx, L.moundH * 0.88, mz);
        animGroup.add(mossMesh);
    }

    const stemTopX = 0.032 * S;
    const stemTopZ = 0.024 * S;
    const stemBaseY = L.moundH * 0.45;
    const stemTopY = stemBaseY + L.stemH;
    const stemPts = [
        [0, stemBaseY, 0],
        [-0.012 * S, stemBaseY + L.stemH * 0.26, -0.010 * S],
        [0.008 * S, stemBaseY + L.stemH * 0.58, 0.010 * S],
        [stemTopX, stemTopY, stemTopZ]
    ];
    const stemRadii = [L.rStemBase, L.rStemMid * 1.06, L.rStemMid, L.rStemTop];
    const stemMesh = markNamedPart(makeMesh(
        'hero_mushroom_stem',
        makeTaperedTube(stemPts, stemRadii, lodSeg(14, 10), lodSeg(16, 12), { capEnds: true }),
        matStem
    ));
    animGroup.add(stemMesh);

    const veilPairs = [
        [0, -0.025 * S],
        [L.rStemMid * 0.92, -0.025 * S],
        [L.rVeilOuter, -0.055 * S],
        [L.rVeilOuter * 0.96, -0.015 * S],
        [L.rStemMid * 1.04, 0.032 * S],
        [0, 0.032 * S]
    ];
    const veilMesh = markNamedPart(makeMesh('hero_stem_veil', makeLatheProfile(veilPairs, lodSeg(20, 12)), matGill));
    veilMesh.position.set(0.006 * S, stemBaseY + L.veilY, 0.008 * S);
    veilMesh.rotation.set(0.06, 0, -0.05);
    animGroup.add(veilMesh);

    const rootAngles = [0.25, 1.85, 3.45, 5.05];
    for (let i = 0; i < rootAngles.length; i++) {
        const ang = rootAngles[i] + (rand() - 0.5) * 0.22;
        const rStart = L.rStemBase * 0.72;
        const rMid = L.rStemBase * 1.48;
        const rEnd = L.rStemBase * 2.05;
        const rootPts = [
            [Math.cos(ang) * rStart, L.moundH + 0.045 * S, Math.sin(ang) * rStart],
            [Math.cos(ang + 0.12) * rMid, L.moundH + 0.020 * S, Math.sin(ang + 0.12) * rMid],
            [Math.cos(ang - 0.06) * rEnd, L.moundH * 0.52, Math.sin(ang - 0.06) * rEnd]
        ];
        const rootMesh = makeMesh(
            `mycelium_root_${i + 1}`,
            makeTaperedTube(rootPts, [0.034 * S, 0.024 * S, 0.012 * S], 8, 8, { capEnds: true }),
            matStem
        );
        animGroup.add(rootMesh);
    }

    const heroCapGroup = makeGroup('hero_cap_assembly');
    heroCapGroup.position.set(stemTopX, stemTopY - 0.02 * S, stemTopZ);
    heroCapGroup.rotation.set(0.075, 0.12, -0.065);
    animGroup.add(heroCapGroup);

    const capPairs = [
        [0, 0.035 * S],
        [L.rCap * 0.74, 0.015 * S],
        [L.rCap * 0.96, -0.022 * S],
        [L.rCap * 1.02, 0.026 * S],
        [L.rCap * 0.95, L.capH * 0.34],
        [L.rCap * 0.74, L.capH * 0.68],
        [L.rCap * 0.42, L.capH * 0.92],
        [0, L.capH]
    ];
    const capMesh = markNamedPart(makeMesh('hero_mushroom_cap', makeLatheProfile(capPairs, lodSeg(28, 16), [1.03, 1.0, 0.97]), matCap));
    heroCapGroup.add(capMesh);

    const gillDiscPairs = [
        [0, -0.010 * S],
        [L.rCap * 0.84, -0.014 * S],
        [L.rCap * 0.90, 0.012 * S],
        [0, 0.040 * S]
    ];
    const gillDisc = markNamedPart(makeMesh('hero_gill_disc', makeLatheProfile(gillDiscPairs, lodSeg(22, 14)), matGill));
    heroCapGroup.add(gillDisc);

    const gillCount = 12;
    const gillLen = Math.max(0.08 * S, L.rCap * 0.74 - L.rStemTop * 0.75);
    const gillGeo = makeRoundedBox(0.014 * S, 0.042 * S, gillLen, 0.004 * S, 1, 2.4);
    for (let i = 0; i < gillCount; i++) {
        const ang = (i / gillCount) * Math.PI * 2;
        const rMidGill = L.rStemTop * 0.78 + gillLen * 0.5;
        const fin = makeMesh(`hero_gill_fin_${i + 1}`, gillGeo, matGill);
        fin.position.set(Math.sin(ang) * rMidGill, -0.004 * S, Math.cos(ang) * rMidGill);
        fin.rotation.y = ang;
        heroCapGroup.add(fin);
    }
    gillGeo.dispose();

    const spotDefs = [
        { az: 0.25, el: 0.74, r: 0.056 * S },
        { az: 1.45, el: 0.62, r: 0.048 * S },
        { az: 2.65, el: 0.70, r: 0.052 * S },
        { az: 3.90, el: 0.60, r: 0.046 * S },
        { az: 5.15, el: 0.68, r: 0.050 * S },
        { az: 0.85, el: 0.36, r: 0.036 * S },
        { az: 2.10, el: 0.34, r: 0.034 * S },
        { az: 3.35, el: 0.38, r: 0.038 * S },
        { az: 4.65, el: 0.35, r: 0.035 * S }
    ];
    for (let i = 0; i < spotDefs.length; i++) {
        const sd = spotDefs[i];
        const ringFrac = Math.cos(sd.el * Math.PI * 0.48);
        const domeR = L.rCap * (0.98 * ringFrac + 0.04 * (1 - ringFrac));
        const domeY = L.capH * Math.sin(sd.el * Math.PI * 0.5) * 0.96;
        const sx = Math.cos(sd.az) * domeR * 1.03;
        const sz = Math.sin(sd.az) * domeR * 0.97;
        const spotGeo = makeSmoothBlob(sd.r, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.05, seed: 71 + i * 5 });
        const spotMesh = makeMesh(`hero_cap_spot_${i + 1}`, spotGeo, matSpot, false);
        spotMesh.position.set(sx, domeY, sz);
        const normalVec = new THREE.Vector3(sx / (L.rCap * 1.03), 0.75 + sd.el * 1.35, sz / (L.rCap * 0.97)).normalize();
        spotMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normalVec);
        heroCapGroup.add(spotMesh);
    }

    const sproutSlots = [
        { ang: 0.62, distFrac: 0.56, h: 0.30 * S, rSubCap: 0.145 * S, lean: 0.16 },
        { ang: 2.38, distFrac: 0.60, h: 0.24 * S, rSubCap: 0.118 * S, lean: 0.20 },
        { ang: 4.55, distFrac: 0.54, h: 0.27 * S, rSubCap: 0.132 * S, lean: 0.14 },
        { ang: 1.48, distFrac: 0.62, h: 0.20 * S, rSubCap: 0.102 * S, lean: 0.18 }
    ];
    for (let i = 0; i < sproutCount; i++) {
        const sp = sproutSlots[i];
        const rDist = Math.max(L.rStemBase + sp.rSubCap * 0.85, L.rMound * sp.distFrac);
        const clampedDist = Math.min(rDist, L.rMound - sp.rSubCap * 0.55);
        const bx = Math.cos(sp.ang) * clampedDist;
        const bz = Math.sin(sp.ang) * clampedDist;
        const tx = bx + Math.cos(sp.ang) * sp.h * sp.lean;
        const tz = bz + Math.sin(sp.ang) * sp.h * sp.lean;
        const baseY = L.moundH * 0.62;
        const topY = baseY + sp.h;

        const subStem = makeMesh(
            `sprout_stem_${i + 1}`,
            makeTaperedTube(
                [[bx, baseY, bz], [(bx + tx) * 0.5, baseY + sp.h * 0.52, (bz + tz) * 0.5], [tx, topY, tz]],
                [sp.rSubCap * 0.34, sp.rSubCap * 0.24, sp.rSubCap * 0.28],
                8, 10, { capEnds: true }
            ),
            matStem
        );
        animGroup.add(subStem);

        const subCapH = sp.rSubCap * 0.86;
        const subCapPairs = [
            [0, 0.012 * S],
            [sp.rSubCap * 0.92, -0.008 * S],
            [sp.rSubCap * 1.02, 0.014 * S],
            [sp.rSubCap * 0.72, subCapH * 0.64],
            [0, subCapH]
        ];
        const subCap = markNamedPart(makeMesh(`sprout_cap_${i + 1}`, makeLatheProfile(subCapPairs, lodSeg(16, 10)), matCap));
        subCap.position.set(tx, topY - 0.012 * S, tz);
        subCap.rotation.set(Math.sin(sp.ang) * sp.lean * 0.85, 0, -Math.cos(sp.ang) * sp.lean * 0.85);
        animGroup.add(subCap);

        const subSpot = makeMesh(
            `sprout_spot_${i + 1}`,
            makeSmoothBlob(sp.rSubCap * 0.24, { wSeg: 7, hSeg: 5, amp: 0.06, scaleX: 1.1, scaleY: 0.45, scaleZ: 1.0, seed: 103 + i * 9 }),
            matSpot,
            false
        );
        subSpot.position.set(tx, topY + subCapH * 0.84, tz);
        animGroup.add(subSpot);
    }

    if (hasRuneStone) {
        const stoneAng = 3.62;
        const stoneDist = Math.min(L.rMound * 0.62, L.rMound - 0.14 * S);
        const rx = Math.cos(stoneAng) * stoneDist;
        const rz = Math.sin(stoneAng) * stoneDist;
        const stoneH = 0.24 * S;
        const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.18 * S, stoneH, 0.13 * S, 0.028 * S, 1, 2.3, 0.86)));
        const runeStone = markNamedPart(makeMesh('dungeon_rune_stone', stoneGeo, matStone));
        runeStone.position.set(rx, L.moundH * 0.55 + stoneH * 0.48, rz);
        runeStone.rotation.set(0.06, -0.58, 0.08);
        animGroup.add(runeStone);

        mountSurfaceDecal('dungeon_stone_rune', runeStone, runeDecalMat, [0.11 * S, 0.11 * S], {
            face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
        });

        const crystalSpecs = [
            { dx: 0.095 * S, dz: 0.055 * S, h: 0.14 * S, r: 0.028 * S, rx: 0.18, rz: -0.22 },
            { dx: 0.125 * S, dz: -0.025 * S, h: 0.095 * S, r: 0.022 * S, rx: -0.14, rz: -0.32 }
        ];
        for (let ci = 0; ci < crystalSpecs.length; ci++) {
            const cs = crystalSpecs[ci];
            const cryGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [cs.r, 0.015 * S], [cs.r * 0.84, cs.h * 0.68], [0, cs.h]
            ], 6)));
            const cryMesh = makeMesh(`spore_crystal_${ci + 1}`, cryGeo, matCrystal, false);
            cryMesh.position.set(rx + cs.dx, L.moundH * 0.72, rz + cs.dz);
            cryMesh.rotation.set(cs.rx, ci * 0.8, cs.rz);
            animGroup.add(cryMesh);
        }
    }

    const pebbleAngles = [0.05, 2.95, 5.45];
    for (let i = 0; i < pebbleAngles.length; i++) {
        const pa = pebbleAngles[i];
        const pr = L.rMound * (0.76 - i * 0.05);
        const pebR = (0.048 + (i % 2) * 0.016) * S;
        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(pebR, {
            wSeg: 7, hSeg: 5, amp: 0.12, scaleX: 1.28, scaleY: 0.56, scaleZ: 1.04, seed: 141 + i * 11
        })));
        const peb = makeMesh(`dungeon_pebble_${i + 1}`, pebGeo, matStone);
        peb.position.set(Math.cos(pa) * pr, L.moundH * 0.54 + pebR * 0.35, Math.sin(pa) * pr);
        peb.rotation.y = pa + 0.5;
        animGroup.add(peb);
    }

    addSocket('top_stack', heroCapGroup, [0, L.capH + 0.008 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.moundH, L.rMound + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', heroCapGroup, [0, L.capH * 0.35, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(moundMesh, { name: 'col_mound_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(stemMesh, { name: 'col_mushroom_stem', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(capMesh, { name: 'col_mushroom_cap', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}