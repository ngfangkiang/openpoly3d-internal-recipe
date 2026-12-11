// Asset: baron_pit_ribs | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Colossal fossilized leviathan ribcage arching over a sunken basalt boss-arena pit with dorsal spine, rune obelisk, and void crystals.

export const meta = {
    id: 'baron_pit_ribs',
    name: 'Baron Pit Ribs',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_arena', 'night_glow', 'equippable_sockets'],
    sceneTags: ['baron', 'pit', 'ribs', 'boss_arena', 'fossil', 'moba', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'void_basalt', options: ['void_basalt', 'elder_moss', 'ember_chasm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pitRadius: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.4, step: 0.2 },
        ribPairs: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasVoidCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Void Basalt Pit',
            values: { colorway: 'void_basalt', accentColor: '', pitRadius: 2.8, ribPairs: 4, hasVoidCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Elder Moss Cavern',
            values: { colorway: 'elder_moss', accentColor: '', pitRadius: 2.4, ribPairs: 3, hasVoidCrystals: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Leviathan Pit',
            values: { colorway: 'void_basalt', accentColor: '#9B4DFF', pitRadius: 3.4, ribPairs: 5, hasVoidCrystals: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Awakened Void Rift',
            values: { colorway: 'void_basalt', accentColor: '#C84BFF', pitRadius: 3.0, ribPairs: 4, hasVoidCrystals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ember Chasm Arena',
            values: { colorway: 'ember_chasm', accentColor: '#FF6A2B', pitRadius: 3.2, ribPairs: 5, hasVoidCrystals: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['void_rift_obelisk', 'mossy_arena_ward_totem', 'ancient_boss_altar_pedestal', 'cracked_basalt_river_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_basalt', 'elder_moss', 'ember_chasm'], 'void_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pitRadius = clamp(options.pitRadius, 2.4, 3.4, 2.8);
    const ribPairs = clampInt(options.ribPairs, 3, 5, 4);
    const hasVoidCrystals = options.hasVoidCrystals !== undefined ? Boolean(options.hasVoidCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pitRadius, ribPairs, hasVoidCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        void_basalt: {
            basalt: '#3F4352',
            dirt: '#2C2F3A',
            bone: '#E6DCC8',
            boneDark: '#B9AA92',
            moss: '#3E7A58',
            iron: '#363C46',
            brass: '#C99848',
            glow: '#B54CFF'
        },
        elder_moss: {
            basalt: '#545F64',
            dirt: '#3F4843',
            bone: '#EAE4D3',
            boneDark: '#BFB69E',
            moss: '#4F9A48',
            iron: '#3B4248',
            brass: '#D2A652',
            glow: '#2FE6A6'
        },
        ember_chasm: {
            basalt: '#3A3236',
            dirt: '#2A2224',
            bone: '#DFCEB8',
            boneDark: '#A68E76',
            moss: '#6B5A3E',
            iron: '#2F3238',
            brass: '#D48A3C',
            glow: '#FF6A2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.void_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPit: pitRadius * S,
        rPlinth: (pitRadius + 0.62) * S,
        rFloor: (pitRadius - 0.34) * S,
        plinthH: 0.28 * S,
        floorThick: 0.08 * S,
        floorY: 0.34 * S,
        cliffBaseH: 1.35 * S,
        cliffBackH: 2.05 * S,
        ribBaseY: 0.82 * S,
        ribPeakH: (2.85 + (pitRadius - 2.4) * 0.42) * S,
        rRibBase: 0.23 * S,
        rRibMid: 0.17 * S,
        rRibTip: 0.048 * S,
        archApexY: (3.25 + (pitRadius - 2.4) * 0.42) * S,
        ribPairs,
        hasVoidCrystals: hasVoidCrystals ? 1 : 0
    });

    const matBasalt = makeMat('mat_pit_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDirt = makeMat('mat_pit_dirt', 'stone_mineral', {
        color: pal.dirt, roughness: 0.92, metalness: 0.02, microKind: 'stone'
    });
    const matBone = makeMat('mat_pit_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.56, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBoneDark = makeMat('mat_pit_bone_dark', 'secondary_trim', {
        color: pal.boneDark, roughness: 0.68, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matMoss = makeMat('mat_pit_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02
    });
    const matIron = makeMat('mat_pit_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_pit_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_pit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.86, 1.14] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pit_basalt) matByName.mat_pit_basalt.color.set(p.basalt);
        if (matByName.mat_pit_dirt) matByName.mat_pit_dirt.color.set(p.dirt);
        if (matByName.mat_pit_bone) matByName.mat_pit_bone.color.set(p.bone);
        if (matByName.mat_pit_bone_dark) matByName.mat_pit_bone_dark.color.set(p.boneDark);
        if (matByName.mat_pit_moss) matByName.mat_pit_moss.color.set(p.moss);
        if (matByName.mat_pit_iron) matByName.mat_pit_iron.color.set(p.iron);
        if (matByName.mat_pit_brass) matByName.mat_pit_brass.color.set(p.brass);
        if (matByName.mat_pit_glow) {
            matByName.mat_pit_glow.color.set(g);
            setDayEmissive(matByName.mat_pit_glow, g, 0.35);
            setNightEmissive(matByName.mat_pit_glow, g, 1.55);
        }
    });

    // 1. Grounded Circular Crater Plinth & Stepped Inner Arena Floor
    const plinthProfile = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.985, L.plinthH * 0.72],
        [L.rPlinth * 0.94, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('pit_plinth_base', makeLatheProfile(plinthProfile, 20), matBasalt));
    animGroup.add(plinthMesh);

    const floorProfile = [
        [0, 0],
        [L.rFloor, 0],
        [L.rFloor * 0.97, L.floorThick],
        [0, L.floorThick]
    ];
    const floorMesh = markNamedPart(makeMesh('pit_arena_floor', makeLatheProfile(floorProfile, 20), matDirt));
    floorMesh.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(floorMesh);

    // 512px Arena Sigil Decal mounted cleanly on pit floor (+Y face)
    const sigilMat = makeCanvasDecal('mat_pit_arena_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.024;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.boneDark;
        ctx2d.lineWidth = w * 0.014;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.76, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            const x0 = cx + Math.cos(ang) * rOuter * 0.76;
            const y0 = cy + Math.sin(ang) * rOuter * 0.76;
            const x1 = cx + Math.cos(ang) * rOuter * 0.96;
            const y1 = cy + Math.sin(ang) * rOuter * 0.96;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, y0);
            ctx2d.lineTo(x1, y1);
            ctx2d.stroke();
        }

        // Stylized Baron three-claw crest at center
        ctx2d.fillStyle = glowHex;
        for (const sgn of [-1, 0, 1]) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx + sgn * w * 0.09, cy + h * 0.16);
            ctx2d.lineTo(cx + sgn * w * 0.14 - w * 0.025, cy - h * 0.14 + Math.abs(sgn) * h * 0.05);
            ctx2d.lineTo(cx + sgn * w * 0.14 + w * 0.025, cy - h * 0.14 + Math.abs(sgn) * h * 0.05);
            ctx2d.closePath();
            ctx2d.fill();
        }

        ctx2d.fillStyle = pal.bone;
        ctx2d.font = `bold ${Math.round(w * 0.055)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BARON PIT', cx, cy + h * 0.31, w * 0.56);
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const sigilSize = L.rFloor * 1.48;
    mountSurfaceDecal('pit_floor_sigil', floorMesh, sigilMat, [sigilSize, sigilSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Stepped Front Entrance Threshold (+Z)
    const step1 = makeMesh('pit_entry_step_outer', bakeConvexEdgeHighlight(makeRoundedBox(1.86 * S, 0.15 * S, 0.64 * S, 0.04 * S, 2, 2.45)), matBasalt);
    step1.position.set(0, L.plinthH + 0.045 * S, L.rPlinth * 0.78);
    const step2 = makeMesh('pit_entry_step_inner', bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.10 * S, 0.44 * S, 0.03 * S, 2, 2.45)), matBoneDark);
    step2.position.set(0, L.plinthH + 0.025 * S, L.rPlinth * 0.62);
    animGroup.add(step1, step2);

    // 2. Horseshoe Basalt Cliff Rim (Open toward +Z front entry)
    const cliffCount = 9;
    const cliffStartDeg = 132;
    const cliffEndDeg = 408;
    const rCliffArc = L.rPit * 0.96;
    for (let i = 0; i < cliffCount; i++) {
        const u = i / (cliffCount - 1);
        const deg = cliffStartDeg + u * (cliffEndDeg - cliffStartDeg);
        const rad = (deg * Math.PI) / 180;
        const backWeight = Math.sin(u * Math.PI);
        const rockH = L.cliffBaseH + backWeight * (L.cliffBackH - L.cliffBaseH) + (rand() - 0.5) * 0.16 * S;
        const rockW = (0.98 + backWeight * 0.34) * S;
        const rockD = (0.86 + backWeight * 0.24) * S;
        const rockGeo = bakeConvexEdgeHighlight(makeRoundedBox(rockW, rockH, rockD, 0.14 * S, 2, 2.35, 0.76));
        const rock = makeMesh(`pit_cliff_monolith_${i + 1}`, rockGeo, matBasalt);
        const cx = Math.sin(rad) * rCliffArc;
        const cz = Math.cos(rad) * rCliffArc;
        rock.position.set(cx, L.plinthH + rockH * 0.46, cz);
        rock.rotation.set((rand() - 0.5) * 0.08, rad + (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.08);
        animGroup.add(rock);
        if (i === 4) markNamedPart(rock);
    }

    // Porous Stylized Implicit Crag Outcrops anchoring rear flanks (back-3/4 depth)
    for (const sgn of [-1, 1]) {
        const cragGeo = makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.45 * S, 0], r: 0.56 * S },
            { op: 'add', pos: [sgn * 0.34 * S, 0.24 * S, 0.22 * S], r: 0.42 * S },
            { op: 'add', pos: [-sgn * 0.22 * S, 0.78 * S, -0.14 * S], r: 0.38 * S },
            { op: 'sub', pos: [sgn * 0.12 * S, 0.55 * S, 0.36 * S], r: 0.24 * S }
        ], { resolution: 18, blend: 0.22 * S, noiseAmp: 0.025 * S, seed: sgn > 0 ? 17 : 31 }));
        const crag = makeMesh(`pit_crag_outcrop_${sgn > 0 ? 'l' : 'r'}`, cragGeo, matBasalt);
        crag.position.set(sgn * L.rPit * 0.86, L.plinthH + 0.04 * S, -L.rPit * 0.58);
        animGroup.add(crag);
    }

    // 3. Colossal Fossilized Baron Ribcage Arches (with Battle-Shattered Front-Right Rib for Hero Asymmetry)
    const ribAnchorRecords = [];
    for (let i = 0; i < L.ribPairs; i++) {
        const u = L.ribPairs === 1 ? 0.5 : i / (L.ribPairs - 1);
        const azDeg = 58 + u * 86;
        const azRad = (azDeg * Math.PI) / 180;
        const archScale = 0.84 + 0.24 * Math.sin(u * Math.PI * 0.85 + 0.25);
        const ribTopY = L.ribPeakH * archScale;

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const isBrokenHeroRib = (i === 0 && sgn === -1);
            const rBaseArc = L.rPit * 0.95;
            const bx = sgn * Math.sin(azRad) * rBaseArc;
            const bz = Math.cos(azRad) * rBaseArc;
            const by = L.ribBaseY + u * 0.26 * S;

            const radDirX = sgn * Math.sin(azRad);
            const radDirZ = Math.cos(azRad);

            // Bone socket knuckle emerging from basalt cliff
            const collar = makeMesh(
                `rib_socket_collar_${sideTag}_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.56 * S, 0.11 * S, 2, 2.35, 0.82)),
                matBoneDark
            );
            collar.position.set(bx, by, bz);
            collar.rotation.y = Math.atan2(radDirX, radDirZ);
            animGroup.add(collar);

            if (isBrokenHeroRib) {
                const stumpPts = [
                    [bx + radDirX * 0.10 * S, by - 0.18 * S, bz + radDirZ * 0.10 * S],
                    [bx + radDirX * 0.16 * S, by + 0.46 * S, bz + radDirZ * 0.16 * S],
                    [bx - radDirX * 0.08 * S, by + 1.06 * S, bz - radDirZ * 0.08 * S],
                    [bx - radDirX * 0.42 * S, by + 1.48 * S, bz - radDirZ * 0.34 * S]
                ];
                const stumpGeo = makeTaperedTube(stumpPts, [L.rRibBase * 1.06, L.rRibBase * 0.92, L.rRibMid * 1.05, L.rRibMid * 0.82], 10, 8, {
                    profile: 'round', aspect: 1.32, capEnds: true
                });
                const stumpMesh = markNamedPart(makeMesh('baron_rib_broken_stump', stumpGeo, matBone));
                animGroup.add(stumpMesh);

                // Fallen shattered rib tip embedded in the pit floor near front-right
                const fallenPts = [
                    [-L.rPit * 0.54, L.floorY + 0.14 * S, L.rPit * 0.46],
                    [-L.rPit * 0.36, L.floorY + 0.20 * S, L.rPit * 0.26],
                    [-L.rPit * 0.14, L.floorY + 0.08 * S, L.rPit * 0.18]
                ];
                const fallenGeo = makeTaperedTube(fallenPts, [L.rRibMid * 0.86, L.rRibMid * 0.62, L.rRibTip * 1.1], 8, 8, {
                    profile: 'round', aspect: 1.28, capEnds: true
                });
                const fallenMesh = markNamedPart(makeMesh('baron_rib_fallen_tip', fallenGeo, matBone));
                animGroup.add(fallenMesh);
            } else {
                const pts = [
                    [bx + radDirX * 0.12 * S, by - 0.20 * S, bz + radDirZ * 0.12 * S],
                    [bx + radDirX * 0.24 * S, by + 0.62 * S, bz + radDirZ * 0.22 * S],
                    [bx - radDirX * 0.06 * S, ribTopY * 0.72, bz - radDirZ * 0.06 * S],
                    [bx - radDirX * 0.74 * S, ribTopY * 0.98, bz - radDirZ * 0.52 * S],
                    [bx - radDirX * 1.48 * S, ribTopY * 0.94, bz - radDirZ * 0.96 * S],
                    [bx - radDirX * 1.98 * S, ribTopY * 0.78, bz - radDirZ * 1.18 * S]
                ];
                const radii = [
                    L.rRibBase * 1.08,
                    L.rRibBase * 0.96,
                    L.rRibMid * 1.12,
                    L.rRibMid * 0.94,
                    L.rRibMid * 0.62,
                    L.rRibTip
                ];
                const ribGeo = makeTaperedTube(pts, radii, 14, 8, {
                    profile: 'round', aspect: 1.35, capEnds: true
                });
                const ribMesh = makeMesh(`baron_rib_${sideTag}_${i + 1}`, ribGeo, matBone);
                if (i === 1 && sgn === 1) markNamedPart(ribMesh);
                animGroup.add(ribMesh);
                ribAnchorRecords.push({ sideTag, idx: i, midPt: pts[2], basePt: pts[1] });
            }
        }
    }

    // 4. Dorsal Spine Vertebrae & Neural Fin Spines (Back-3/4 & Top-Down Hero Detail)
    const vertCount = L.ribPairs + 1;
    const spineFinPts = [[-0.08 * S, 0], [0.16 * S, 0.04 * S], [0.06 * S, 0.68 * S], [-0.14 * S, 0.52 * S]];
    const spineFinGeo = makeBeveledExtrude(spineFinPts, 0.14 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (let v = 0; v < vertCount; v++) {
        const u = vertCount === 1 ? 0.5 : v / (vertCount - 1);
        const deg = 148 + u * 64;
        const rad = (deg * Math.PI) / 180;
        const rSpine = L.rPit * 1.04;
        const vx = Math.sin(rad) * rSpine;
        const vz = Math.cos(rad) * rSpine;
        const vy = L.plinthH + L.cliffBackH * (0.72 + 0.14 * Math.sin(u * Math.PI));

        const vertBody = makeMesh(
            `baron_vertebra_${v + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.48 * S, 0.58 * S, 0.09 * S, 2, 2.35, 0.88)),
            matBoneDark
        );
        vertBody.position.set(vx, vy, vz);
        vertBody.rotation.y = rad;
        animGroup.add(vertBody);
        if (v === Math.floor(vertCount / 2)) markNamedPart(vertBody);

        const fin = makeMesh(`baron_spine_fin_${v + 1}`, spineFinGeo, matBone);
        fin.position.set(vx + Math.sin(rad) * 0.14 * S, vy + 0.18 * S, vz + Math.cos(rad) * 0.14 * S);
        fin.rotation.set(-0.22, rad, 0);
        animGroup.add(fin);
    }
    spineFinGeo.dispose();

    // 5. Forged Iron Binding Bands & Anchoring Chain (Asymmetric Industrial Storytelling)
    const chainTarget = ribAnchorRecords.find(r => r.sideTag === 'l' && r.idx === 1) || ribAnchorRecords[0];
    if (chainTarget) {
        const band = makeMesh(
            'rib_iron_shackle_band',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 0.46 * S, 0.04 * S, 2, 2.45)),
            matIron
        );
        band.position.set(chainTarget.midPt[0], chainTarget.midPt[1], chainTarget.midPt[2]);
        band.rotation.z = 0.35;
        animGroup.add(band);

        const stakeX = L.rPit * 0.92;
        const stakeZ = -L.rPit * 0.18;
        const stakeY = L.plinthH + L.cliffBaseH * 0.92;
        const stake = makeMesh('pit_mooring_stake', makeRoundedBox(0.18 * S, 0.52 * S, 0.18 * S, 0.03 * S, 1, 2.5, 0.72), matIron);
        stake.position.set(stakeX, stakeY, stakeZ);
        stake.rotation.z = -0.18;
        animGroup.add(stake);

        makeStrutBetween(
            'rib_anchor_chain',
            [chainTarget.midPt[0], chainTarget.midPt[1] - 0.06 * S, chainTarget.midPt[2]],
            [stakeX, stakeY + 0.14 * S, stakeZ],
            0.038 * S,
            matIron,
            { parent: animGroup, embed: 0.04 * S }
        );
    }

    // 6. Asymmetric Hero Focal Accent: Front-Left Ancient Ward Obelisk & Rune Brazier
    const obX = L.rPit * 0.72;
    const obZ = L.rPit * 0.64;
    const obH = 1.62 * S;
    const obelisk = markNamedPart(makeMesh(
        'pit_ward_obelisk',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, obH, 0.52 * S, 0.06 * S, 2, 2.4, 0.76)),
        matBasalt
    ));
    obelisk.position.set(obX, L.plinthH + obH * 0.48, obZ);
    obelisk.rotation.set(0.04, -0.45, -0.05);
    animGroup.add(obelisk);

    const obCollar = makeMesh('ward_obelisk_brass_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.14 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matBrass);
    obCollar.position.set(obX - 0.04 * S, L.plinthH + obH * 0.94, obZ + 0.02 * S);
    obCollar.rotation.y = -0.45;
    animGroup.add(obCollar);

    const brazierCore = makeMesh('ward_obelisk_brazier_core', makeFaceted(makeRoundedBox(0.24 * S, 0.34 * S, 0.24 * S, 0.04 * S, 1, 2.4, 0.42)), matGlow, false);
    brazierCore.position.set(obX - 0.04 * S, L.plinthH + obH * 1.12, obZ + 0.02 * S);
    brazierCore.rotation.y = -0.45;
    animGroup.add(brazierCore);

    const runeHatch = makeMesh('ward_obelisk_rune_frame', makeRecessedPanel(0.34 * S, 0.52 * S, 0.10 * S, 0.045 * S, 0.05 * S, 0.012 * S), matBrass);
    runeHatch.position.set(obX - 0.11 * S, L.plinthH + obH * 0.54, obZ + 0.23 * S);
    runeHatch.rotation.set(-0.08, -0.45, 0);
    animGroup.add(runeHatch);

    const runePlaqueMat = makeCanvasDecal('mat_pit_ward_rune', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dirt;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.strokeRect(w * 0.12, h * 0.10, w * 0.76, h * 0.80);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.20);
        ctx2d.lineTo(w * 0.72, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.lineTo(w * 0.28, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('ward_obelisk_rune_decal', runeHatch, runePlaqueMat, [0.23 * S, 0.38 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 7. Grounded Vinyl Moss Clumps around Cliff Footings
    const mossGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.15 });
    for (const [mi, mx, mz] of [
        [1, L.rPit * 0.64, L.rPit * 0.28],
        [2, -L.rPit * 0.68, L.rPit * 0.24],
        [3, L.rPit * 0.42, -L.rPit * 0.66],
        [4, -L.rPit * 0.44, -L.rPit * 0.64]
    ]) {
        const moss = makeMesh(`pit_moss_clump_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.floorY + 0.08 * S, mz);
        moss.rotation.y = mi * 1.1;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 8. Conditional Structure Knob: Void Crystal Clusters & Floor Fissures
    if (hasVoidCrystals) {
        const crystalGeoLarge = makeFaceted(makeRoundedBox(0.24 * S, 0.82 * S, 0.24 * S, 0.04 * S, 1, 2.4, 0.32));
        const crystalGeoSmall = makeFaceted(makeRoundedBox(0.16 * S, 0.52 * S, 0.16 * S, 0.03 * S, 1, 2.4, 0.30));
        const crystalClusters = [
            { tag: 'back_center', x: 0, z: -L.rPit * 0.72, y: L.floorY + 0.36 * S, ry: 0.15 },
            { tag: 'flank_l', x: L.rPit * 0.66, z: -L.rPit * 0.32, y: L.floorY + 0.30 * S, ry: 0.85 },
            { tag: 'flank_r', x: -L.rPit * 0.66, z: -L.rPit * 0.28, y: L.floorY + 0.30 * S, ry: -0.75 }
        ];
        for (const cl of crystalClusters) {
            const cMain = makeMesh(`void_crystal_main_${cl.tag}`, crystalGeoLarge, matGlow, false);
            cMain.position.set(cl.x, cl.y, cl.z);
            cMain.rotation.set(0.14, cl.ry, -0.10);
            const cSide = makeMesh(`void_crystal_side_${cl.tag}`, crystalGeoSmall, matGlow, false);
            cSide.position.set(cl.x + 0.18 * S, cl.y - 0.10 * S, cl.z + 0.14 * S);
            cSide.rotation.set(-0.22, cl.ry + 0.6, 0.26);
            animGroup.add(cMain, cSide);
            if (cl.tag === 'back_center') markNamedPart(cMain);
        }
        crystalGeoLarge.dispose();
        crystalGeoSmall.dispose();

        // Localized Glowing Pit Floor Fissure Veins
        const fissureGeo = makeRoundedBox(0.10 * S, 0.03 * S, 0.86 * S, 0.01 * S, 1, 2.5);
        for (const [fi, fx, fz, fry] of [
            [1, 0.36 * S, -0.32 * S, 0.55],
            [2, -0.40 * S, -0.26 * S, -0.62]
        ]) {
            const fis = makeMesh(`pit_void_fissure_${fi}`, fissureGeo, matGlow, false);
            fis.position.set(fx, L.floorY + 0.015 * S, fz);
            fis.rotation.y = fry;
            animGroup.add(fis);
        }
        fissureGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.floorY, L.rPlinth * 0.86], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.archApexY, -L.rPit * 0.12], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('pit_center', animGroup, [0, L.floorY, 0], [0, 0, 0], { accepts: ['vfx_impact', 'prop_small'] });

    addAutoCollider(plinthMesh, { name: 'col_pit_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_pit_rim_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH + L.cliffBackH * 0.55, -L.rPit * 0.88],
        halfExtents: [L.rPit * 0.92, L.cliffBackH * 0.55, 0.68 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pit_ribs_canopy',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.ribPeakH * 0.65, -L.rPit * 0.10],
        halfExtents: [L.rPit * 1.05, L.ribPeakH * 0.42, L.rPit * 0.92],
        layer: 'architecture'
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