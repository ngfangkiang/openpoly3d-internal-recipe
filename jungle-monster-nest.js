// Asset: jungle_monster_nest | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'jungle_monster_nest',
    name: 'Jungle Monster Nest',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['lair_spawn_point', 'destructible_eggs', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['jungle', 'monster', 'nest', 'lair', 'eggs', 'roots', 'tropical', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_brood', options: ['emerald_brood', 'obsidian_venom', 'amber_canopy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nestRadius: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.85, step: 0.15 },
        eggCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasBoneArchAndSpore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Brood Lair', values: { colorway: 'emerald_brood', accentColor: '', nestRadius: 1.45, eggCount: 3, hasBoneArchAndSpore: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Hatchling Hollow', values: { colorway: 'emerald_brood', accentColor: '', nestRadius: 1.15, eggCount: 1, hasBoneArchAndSpore: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Canopy Clutch', values: { colorway: 'amber_canopy', accentColor: '', nestRadius: 1.85, eggCount: 5, hasBoneArchAndSpore: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Venom Spore Night', values: { colorway: 'obsidian_venom', accentColor: '#00E5FF', nestRadius: 1.45, eggCount: 4, hasBoneArchAndSpore: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Moss Basin', values: { colorway: 'amber_canopy', accentColor: '#FF9E2C', nestRadius: 1.60, eggCount: 2, hasBoneArchAndSpore: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['jungle_stalker_beast', 'ancient_totem_shrine', 'bioluminescent_spore_cluster', 'carnivorous_vine_trap'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeCurvedPatch, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_brood', 'obsidian_venom', 'amber_canopy'], 'emerald_brood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nestRadius = clamp(options.nestRadius, 1.15, 1.85, 1.45);
    const eggCount = clampInt(options.eggCount, 1, 5, 3);
    const hasBoneArchAndSpore = options.hasBoneArchAndSpore !== undefined ? Boolean(options.hasBoneArchAndSpore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, nestRadius, eggCount, hasBoneArchAndSpore, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_brood: {
            earth: '#5B4533', moss: '#4C9141', root: '#6C472B', stone: '#6E777A',
            bone: '#E6DBC5', egg: '#D8C89E', foliage: '#2F7D43', glow: '#5BFF7A'
        },
        obsidian_venom: {
            earth: '#3F3A45', moss: '#356E5B', root: '#483530', stone: '#525866',
            bone: '#D9D2C8', egg: '#6E5A82', foliage: '#255E52', glow: '#00E5FF'
        },
        amber_canopy: {
            earth: '#69492F', moss: '#6B993C', root: '#7B4E2A', stone: '#7C756A',
            bone: '#ECE0C8', egg: '#E2A96B', foliage: '#3D843B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_brood;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rNest: nestRadius * S,
        rBowl: nestRadius * 0.68 * S,
        moundH: 0.62 * S,
        bowlFloorY: 0.28 * S,
        rimY: 0.56 * S,
        rEggBase: 0.24 * S,
        eggBaseH: 0.54 * S,
        archH: (1.72 + (nestRadius - 1.45) * 0.45) * S,
        eggCount,
        hasBoneArchAndSpore
    });

    const matEarth = makeMat('mat_nest_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_nest_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.58
    });
    const matRoot = makeMat('mat_nest_root', 'wood_natural', {
        color: pal.root, roughness: 0.78, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matStone = makeMat('mat_nest_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone'
    });
    const matBone = makeMat('mat_nest_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone'
    });
    const matEgg = makeMat('mat_nest_egg', 'organic_skin', {
        color: pal.egg, roughness: 0.34, metalness: 0.06, microKind: 'scales'
    });
    const matFoliage = makeMat('mat_nest_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.68, metalness: 0.02
    });
    const matGlow = makeMat('mat_nest_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.78, 1.22] });

    const glyphDecalMat = makeCanvasDecal('mat_nest_glyph_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.fillStyle = '#2B241E';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.roundRect(42, 42, w - 84, h - 84, 36);
        ctx2d.fill();
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E6DBC5';
        ctx2d.lineWidth = 18;
        ctx2d.lineCap = 'round';
        for (let i = -1; i <= 1; i++) {
            const cx = w * 0.5 + i * 78;
            ctx2d.beginPath();
            ctx2d.moveTo(cx - 24, 118);
            ctx2d.quadraticCurveTo(cx + 18, h * 0.5, cx - 10, h - 118);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.26, 20, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_brood;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nest_earth) matByName.mat_nest_earth.color.set(p.earth);
        if (matByName.mat_nest_moss) matByName.mat_nest_moss.color.set(p.moss);
        if (matByName.mat_nest_root) matByName.mat_nest_root.color.set(p.root);
        if (matByName.mat_nest_stone) matByName.mat_nest_stone.color.set(p.stone);
        if (matByName.mat_nest_bone) matByName.mat_nest_bone.color.set(p.bone);
        if (matByName.mat_nest_egg) matByName.mat_nest_egg.color.set(p.egg);
        if (matByName.mat_nest_foliage) matByName.mat_nest_foliage.color.set(p.foliage);
        if (matByName.mat_nest_glow) {
            matByName.mat_nest_glow.color.set(g);
            setDayEmissive(matByName.mat_nest_glow, g, 0.26);
            setNightEmissive(matByName.mat_nest_glow, g, 1.55);
        }
        if (matByName.mat_nest_glyph_decal) {
            setDayEmissive(matByName.mat_nest_glyph_decal, g, 0.12);
            setNightEmissive(matByName.mat_nest_glyph_decal, g, 0.85);
        }
    });

    const moundProfile = [
        [0, 0],
        [L.rNest * 1.12, 0],
        [L.rNest * 1.08, 0.14 * S],
        [L.rNest * 0.96, 0.36 * S],
        [L.rNest * 0.88, L.moundH],
        [L.rBowl * 1.04, L.moundH + 0.04 * S],
        [L.rBowl * 0.90, L.bowlFloorY + 0.06 * S],
        [L.rBowl * 0.48, L.bowlFloorY],
        [0, L.bowlFloorY]
    ];
    const earthMound = markNamedPart(makeMesh(
        'nest_earth_mound',
        makeLatheProfile(moundProfile, lodSeg(18, 12)),
        matEarth
    ));
    animGroup.add(earthMound);

    const mossBedProfile = [
        [0, L.bowlFloorY - 0.02 * S],
        [L.rBowl * 0.92, L.bowlFloorY - 0.02 * S],
        [L.rBowl * 0.86, L.bowlFloorY + 0.10 * S],
        [L.rBowl * 0.55, L.bowlFloorY + 0.15 * S],
        [0, L.bowlFloorY + 0.13 * S]
    ];
    const mossBed = markNamedPart(makeMesh(
        'nest_moss_bed',
        makeLatheProfile(mossBedProfile, lodSeg(14, 10)),
        matMoss
    ));
    animGroup.add(mossBed);

    const rimCount = 8;
    for (let i = 0; i < rimCount; i++) {
        const a0 = (i / rimCount) * Math.PI * 2;
        const a1 = a0 + (Math.PI * 2) / rimCount * 1.18;
        const rMid = L.rNest * (0.82 + (i % 2) * 0.05);
        const yOff = (i % 2) * 0.055 * S;
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const ang = a0 + (a1 - a0) * t;
            const r = rMid + Math.sin(t * Math.PI) * 0.06 * S;
            const y = L.rimY + yOff + Math.sin(t * Math.PI) * 0.07 * S - (1 - Math.sin(t * Math.PI)) * 0.04 * S;
            pts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
        }
        const rimRoot = makeMesh(
            `nest_rim_branch_${i + 1}`,
            makeTaperedTube(pts, [0.095 * S, 0.125 * S, 0.115 * S, 0.085 * S], lodSeg(10, 6), lodSeg(6, 5)),
            matRoot
        );
        animGroup.add(rimRoot);
    }

    const buttressCount = 6;
    for (let i = 0; i < buttressCount; i++) {
        const ang = (i / buttressCount) * Math.PI * 2 + 0.25 + (rand() - 0.5) * 0.16;
        const cosA = Math.cos(ang), sinA = Math.sin(ang);
        const pts = [
            [cosA * (L.rNest * 0.78), L.rimY - 0.02 * S, sinA * (L.rNest * 0.78)],
            [cosA * (L.rNest * 1.02), L.moundH * 0.52, sinA * (L.rNest * 1.02)],
            [cosA * (L.rNest * 1.18), 0.14 * S, sinA * (L.rNest * 1.18)],
            [cosA * (L.rNest * 1.24), 0.02 * S, sinA * (L.rNest * 1.24)]
        ];
        const bRoot = makeMesh(
            `nest_buttress_root_${i + 1}`,
            makeTaperedTube(pts, [0.13 * S, 0.11 * S, 0.085 * S, 0.045 * S], lodSeg(10, 6), lodSeg(6, 5)),
            matRoot
        );
        animGroup.add(bRoot);
    }

    const eggProfile = [
        [0, 0],
        [L.rEggBase * 0.66, 0.03 * S],
        [L.rEggBase * 0.98, L.eggBaseH * 0.28],
        [L.rEggBase * 0.92, L.eggBaseH * 0.56],
        [L.rEggBase * 0.62, L.eggBaseH * 0.84],
        [L.rEggBase * 0.24, L.eggBaseH * 0.97],
        [0, L.eggBaseH]
    ];
    const eggGeo = makeLatheProfile(eggProfile, lodSeg(12, 8));
    const eggSpotGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.75, scaleZ: 1.0 });

    const eggSlots = [
        { x: 0.02 * S, z: -0.04 * S, sc: 1.18, rx: 0.08, rz: -0.06 },
        { x: -0.34 * S, z: 0.16 * S, sc: 0.94, rx: 0.18, rz: 0.22 },
        { x: 0.34 * S, z: 0.14 * S, sc: 0.90, rx: 0.16, rz: -0.20 },
        { x: -0.24 * S, z: -0.32 * S, sc: 0.86, rx: -0.20, rz: 0.16 },
        { x: 0.28 * S, z: -0.30 * S, sc: 0.84, rx: -0.18, rz: -0.18 }
    ];
    const spreadK = clamp(nestRadius / 1.45, 0.82, 1.22, 1.0);
    for (let i = 0; i < L.eggCount; i++) {
        const slot = eggSlots[i];
        const eggMesh = markNamedPart(makeMesh(`monster_egg_${i + 1}`, eggGeo, matEgg));
        const ex = slot.x * spreadK;
        const ez = slot.z * spreadK;
        const ey = L.bowlFloorY + 0.04 * S;
        eggMesh.position.set(ex, ey, ez);
        eggMesh.rotation.set(slot.rx, i * 1.1, slot.rz);
        eggMesh.scale.setScalar(slot.sc);
        animGroup.add(eggMesh);

        const spotMesh = makeMesh(`monster_egg_glow_${i + 1}`, eggSpotGeo, matGlow, false);
        spotMesh.position.set(
            ex + Math.sin(slot.rz) * 0.04 * S,
            ey + L.eggBaseH * 0.62 * slot.sc,
            ez + L.rEggBase * 0.72 * slot.sc
        );
        spotMesh.scale.setScalar(slot.sc * 0.88);
        animGroup.add(spotMesh);
    }
    eggGeo.dispose();
    eggSpotGeo.dispose();

    const stoneSlots = [
        { a: 0.92, rK: 1.06, rad: 0.34, sx: 1.25, sy: 0.78, sz: 1.05 },
        { a: 2.35, rK: 1.04, rad: 0.30, sx: 1.15, sy: 0.88, sz: 1.12 },
        { a: 3.65, rK: 1.05, rad: 0.36, sx: 1.20, sy: 0.92, sz: 0.98 },
        { a: 5.15, rK: 1.08, rad: 0.28, sx: 1.18, sy: 0.74, sz: 1.08 }
    ];
    for (let i = 0; i < stoneSlots.length; i++) {
        const st = stoneSlots[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(st.rad * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: st.sx, scaleY: st.sy, scaleZ: st.sz, seed: 41 + i * 17
        })));
        const bMesh = makeMesh(`nest_boulder_${i + 1}`, bGeo, matStone);
        const rPos = L.rNest * st.rK;
        bMesh.position.set(Math.cos(st.a) * rPos, st.rad * st.sy * 0.62 * S, Math.sin(st.a) * rPos);
        bMesh.rotation.y = st.a + 0.4;
        animGroup.add(bMesh);
    }

    const monoW = 0.56 * S, monoH = 0.88 * S, monoD = 0.34 * S;
    const runeStone = markNamedPart(makeMesh(
        'nest_rune_monolith',
        bakeConvexEdgeHighlight(makeRoundedBox(monoW, monoH, monoD, 0.05 * S, 2, 2.35, 0.86)),
        matStone
    ));
    const monoAng = 1.98;
    runeStone.position.set(
        Math.cos(monoAng) * (L.rNest * 1.02),
        monoH * 0.48,
        Math.sin(monoAng) * (L.rNest * 1.02)
    );
    runeStone.rotation.set(0.05, -0.34, 0.04);
    animGroup.add(runeStone);

    mountSurfaceDecal('nest_warning_glyph', runeStone, glyphDecalMat, [0.34 * S, 0.42 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    const frondGeo = makeCurvedPatch(0.42 * S, 0.92 * S, 0.036 * S, 0.28, 0.58, { segX: 4, segY: 5, oval: 0.72 });
    const frondCount = 6;
    for (let i = 0; i < frondCount; i++) {
        const ang = (i / frondCount) * Math.PI * 2 + 0.55;
        const frond = makeMesh(`nest_jungle_frond_${i + 1}`, frondGeo, matFoliage);
        const rF = L.rNest * 0.92;
        frond.position.set(Math.cos(ang) * rF, L.moundH * 0.74, Math.sin(ang) * rF);
        frond.rotation.set(0, -ang + Math.PI * 0.5, 0);
        frond.rotateX(-0.78 - (i % 2) * 0.16);
        animGroup.add(frond);
    }
    frondGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.28, scaleY: 0.78, scaleZ: 1.12 });
    for (let i = 0; i < 4; i++) {
        const ang = i * (Math.PI * 0.5) + 0.15;
        const bush = makeMesh(`nest_moss_bush_${i + 1}`, bushGeo, matMoss);
        bush.position.set(Math.cos(ang) * (L.rNest * 1.05), 0.20 * S, Math.sin(ang) * (L.rNest * 1.05));
        bush.scale.setScalar(0.88 + (i % 2) * 0.22);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (L.hasBoneArchAndSpore) {
        const archPts = [
            [-L.rNest * 0.84, 0.08 * S, -L.rNest * 0.52],
            [-L.rNest * 0.92, L.archH * 0.48, -L.rNest * 0.66],
            [-L.rNest * 0.42, L.archH * 0.92, -L.rNest * 0.56],
            [L.rNest * 0.24, L.archH * 1.02, -L.rNest * 0.24],
            [L.rNest * 0.74, L.archH * 0.72, L.rNest * 0.08],
            [L.rNest * 0.92, 0.10 * S, L.rNest * 0.26]
        ];
        const archRoot = markNamedPart(makeMesh(
            'nest_canopy_root_arch',
            makeTaperedTube(archPts, [0.22 * S, 0.18 * S, 0.15 * S, 0.13 * S, 0.14 * S, 0.18 * S], lodSeg(16, 10), lodSeg(8, 6)),
            matRoot
        ));
        animGroup.add(archRoot);

        const ribConfigs = [
            { a: -2.45, lean: 0.28, h: 1.38 * S, r: 0.095 * S },
            { a: -1.95, lean: 0.22, h: 1.56 * S, r: 0.105 * S },
            { a: -1.28, lean: 0.24, h: 1.44 * S, r: 0.095 * S },
            { a: -0.75, lean: 0.30, h: 1.18 * S, r: 0.082 * S }
        ];
        for (let i = 0; i < ribConfigs.length; i++) {
            const rc = ribConfigs[i];
            const ca = Math.cos(rc.a), sa = Math.sin(rc.a);
            const rStart = L.rNest * 0.88;
            const ribPts = [
                [ca * rStart, L.moundH * 0.48, sa * rStart],
                [ca * (rStart + 0.10 * S), rc.h * 0.56, sa * (rStart + 0.10 * S)],
                [ca * (rStart - rc.lean * S), rc.h * 0.92, sa * (rStart - rc.lean * S)],
                [ca * (rStart - (rc.lean + 0.28) * S), rc.h, sa * (rStart - (rc.lean + 0.28) * S)]
            ];
            const rib = markNamedPart(makeMesh(
                `nest_rib_bone_${i + 1}`,
                makeTaperedTube(ribPts, [rc.r, rc.r * 0.86, rc.r * 0.55, 0.018 * S], lodSeg(10, 6), lodSeg(6, 5)),
                matBone
            ));
            animGroup.add(rib);
        }

        const apexPt = [L.rNest * 0.18, L.archH * 0.98, -L.rNest * 0.22];
        const charmTop = [apexPt[0], apexPt[1] - 0.34 * S, apexPt[2]];
        makeStrutBetween('nest_trophy_vine', apexPt, charmTop, 0.018 * S, matRoot, { parent: animGroup, embed: 0.03 * S });
        const fangPts = [
            [charmTop[0], charmTop[1] + 0.02 * S, charmTop[2]],
            [charmTop[0] + 0.04 * S, charmTop[1] - 0.14 * S, charmTop[2] + 0.02 * S],
            [charmTop[0] - 0.02 * S, charmTop[1] - 0.28 * S, charmTop[2] + 0.04 * S]
        ];
        const fangCharm = makeMesh(
            'nest_fang_trophy',
            makeTaperedTube(fangPts, [0.055 * S, 0.042 * S, 0.010 * S], 6, 6),
            matBone
        );
        animGroup.add(fangCharm);

        const capProfile = [
            [0, 0],
            [0.13 * S, 0.01 * S],
            [0.15 * S, 0.06 * S],
            [0.10 * S, 0.13 * S],
            [0, 0.15 * S]
        ];
        const capGeo = makeLatheProfile(capProfile, lodSeg(10, 8));
        const sporeSlots = [
            { x: -L.rNest * 0.72, y0: L.moundH * 0.66, z: -L.rNest * 0.42, h: 0.38 * S, sc: 1.08 },
            { x: -L.rNest * 0.88, y0: L.moundH * 0.50, z: -L.rNest * 0.22, h: 0.26 * S, sc: 0.78 },
            { x: L.rNest * 0.76, y0: L.moundH * 0.58, z: L.rNest * 0.28, h: 0.32 * S, sc: 0.92 },
            { x: L.rNest * 0.64, y0: L.moundH * 0.64, z: L.rNest * 0.46, h: 0.24 * S, sc: 0.72 }
        ];
        for (let i = 0; i < sporeSlots.length; i++) {
            const sp = sporeSlots[i];
            const topPos = [sp.x + (i % 2 ? 0.06 : -0.05) * S, sp.y0 + sp.h, sp.z + 0.04 * S];
            const stalk = makeMesh(
                `nest_spore_stalk_${i + 1}`,
                makeTaperedTube([[sp.x, sp.y0 - 0.04 * S, sp.z], [sp.x, sp.y0 + sp.h * 0.55, sp.z], topPos], [0.042 * S, 0.030 * S, 0.024 * S], 6, 6),
                matBone
            );
            const cap = markNamedPart(makeMesh(`nest_spore_cap_${i + 1}`, capGeo, matGlow, false));
            cap.position.set(topPos[0], topPos[1] - 0.02 * S, topPos[2]);
            cap.scale.setScalar(sp.sc);
            animGroup.add(stalk, cap);
        }
        capGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0.02 * S, L.rNest + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.hasBoneArchAndSpore ? L.archH + 0.08 * S : L.rimY + 0.45 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.bowlFloorY + 0.14 * S, 0], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_nest_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}