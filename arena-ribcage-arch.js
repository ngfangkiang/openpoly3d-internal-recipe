// Asset: arena_ribcage_arch | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Stylized Arena Ribcage Archway
// Primary: Basalt plinth + curved bone rib pairs + vertebral spine | Secondary: Iron shackles, braziers, asymmetric war banner

export const meta = {
    id: 'arena_ribcage_arch',
    name: 'Arena Ribcage Arch',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['arena', 'ribcage', 'arch', 'bone', 'volcanic', 'gate', 'landmark', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'desert_bleached', 'ashen_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 5.4, min: 4.4, max: 6.4, step: 0.5 },
        ribPairs: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Ember Gate',
            values: { colorway: 'obsidian_ember', accentColor: '', archSpan: 5.4, ribPairs: 4, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bleached Bone Span',
            values: { colorway: 'desert_bleached', accentColor: '', archSpan: 4.4, ribPairs: 3, hasBraziersAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Colossal Titan Ribcage',
            values: { colorway: 'obsidian_ember', accentColor: '', archSpan: 6.4, ribPairs: 5, hasBraziersAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Frostfire Night Arena',
            values: { colorway: 'ashen_frost', accentColor: '#00E5FF', archSpan: 5.4, ribPairs: 4, hasBraziersAndBanner: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Sun-Baked Leviathan Arch',
            values: { colorway: 'desert_bleached', accentColor: '#FF9E2C', archSpan: 5.9, ribPairs: 5, hasBraziersAndBanner: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['volcanic_arena_brazier', 'obsidian_gladiator_pillar', 'bone_trophy_totem', 'lava_colosseum_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeSubdividedSheet,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'desert_bleached', 'ashen_frost'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 4.4, 6.4, 5.4);
    const ribPairs = clampInt(options.ribPairs, 3, 5, 4);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, ribPairs, hasBraziersAndBanner, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_ember: {
            bone: '#EAE0CC', boneDark: '#BFA98A', stone: '#363B44', stoneTrim: '#4E5562',
            iron: '#2E333B', brass: '#D4A24C', banner: '#B8333E', glow: '#FF7A24'
        },
        desert_bleached: {
            bone: '#F5EFE2', boneDark: '#D2C0A4', stone: '#B99268', stoneTrim: '#9C754D',
            iron: '#4A433D', brass: '#D6A852', banner: '#C9562B', glow: '#FF9E2C'
        },
        ashen_frost: {
            bone: '#DDE6EE', boneDark: '#9EB0C2', stone: '#3E4856', stoneTrim: '#5B697A',
            iron: '#2B3340', brass: '#9AB2C8', banner: '#2E5B9A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const glowHex = resolveHex(accentColor, pal.glow);

    const ribSpacing = 0.72 * S;
    const buttressD = (1.15 + (ribPairs - 1) * 0.72) * S;
    const L = strictLayout({
        S,
        archSpan: archSpan * S,
        ribPairs,
        hasBraziersAndBanner,
        ribSpacing,
        plinthW: (archSpan + 2.6) * S,
        plinthH: 0.34 * S,
        plinthD: buttressD + 1.35 * S,
        walkwayW: (archSpan - 0.75) * S,
        walkwayH: 0.08 * S,
        buttressW: 1.36 * S,
        buttressH: 1.48 * S,
        buttressD,
        buttressX: (archSpan * 0.5 + 0.36) * S,
        ribSpanHalf: (archSpan * 0.5) * S,
        archCrownY: (archSpan * 0.76 + 1.05) * S,
        rRibBase: 0.25 * S,
        rRibMid: 0.20 * S,
        rRibTip: 0.12 * S
    });

    const matBone = makeMat('mat_arch_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone'
    });
    const matBoneDark = makeMat('mat_arch_bone_dark', 'secondary_trim', {
        color: pal.boneDark, roughness: 0.66, metalness: 0.04, microKind: 'horn_bone'
    });
    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matStoneTrim = makeMat('mat_arch_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.04, microKind: 'stone'
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_arch_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matEmber = makeMat('mat_arch_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_arch_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 68);
        ctx2d.lineTo(w * 0.78, h * 0.5);
        ctx2d.lineTo(w * 0.5, h - 68);
        ctx2d.lineTo(w * 0.22, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.bone;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, 54, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#242830';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.43, h * 0.43, 12, 0, Math.PI * 2);
        ctx2d.arc(w * 0.57, h * 0.43, 12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.34, h * 0.64, w * 0.32, 22);
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_bone) matByName.mat_arch_bone.color.set(p.bone);
        if (matByName.mat_arch_bone_dark) matByName.mat_arch_bone_dark.color.set(p.boneDark);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_stone_trim) matByName.mat_arch_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_banner) matByName.mat_arch_banner.color.set(p.banner);
        if (matByName.mat_arch_ember) {
            matByName.mat_arch_ember.color.set(g);
            setDayEmissive(matByName.mat_arch_ember, g, 0.42);
            setNightEmissive(matByName.mat_arch_ember, g, 1.75);
        }
        if (matByName.mat_arch_crest_decal) {
            setDayEmissive(matByName.mat_arch_crest_decal, g, 0.18);
            setNightEmissive(matByName.mat_arch_crest_decal, g, 0.95);
        }
    });

    // 1. Tiered Basalt Plinth & Arena Flagstone Walkway
    const plinth = markNamedPart(makeMesh(
        'arena_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45)),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const walkway = markNamedPart(makeMesh(
        'arena_walkway_deck',
        makeRoundedBox(L.walkwayW, L.walkwayH, L.plinthD - 0.18 * S, 0.03 * S, 2, 2.5),
        matStoneTrim
    ));
    walkway.position.set(0, L.plinthH + L.walkwayH * 0.5 - 0.015 * S, 0);
    animGroup.add(walkway);

    const stepGeo = makeRoundedBox(L.walkwayW * 0.88, 0.18 * S, 0.46 * S, 0.04 * S, 2, 2.45);
    for (const sz of [-1, 1]) {
        const step = makeMesh(`arena_entry_step_${sz > 0 ? 'f' : 'b'}`, stepGeo, matStoneTrim);
        step.position.set(0, 0.09 * S, sz * (L.plinthD * 0.5 + 0.16 * S));
        animGroup.add(step);
    }
    stepGeo.dispose();

    // 2. Twin Battered Stone Anchor Buttresses, Caps, Relief Panels & Volcanic Outcrops
    const buttressBaseY = L.plinthH - 0.03 * S;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW, L.buttressH, L.buttressD, 0.08 * S, 2, 2.45, 0.86));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW * 0.96, 0.22 * S, L.buttressD * 0.96, 0.05 * S, 2, 2.5));
    const reliefGeo = makeRecessedPanel(0.76 * S, 0.76 * S, 0.16 * S, 0.10 * S, 0.09 * S, 0.02 * S);
    const quoinGeo = makeRoundedBox(0.24 * S, 0.34 * S, 0.24 * S, 0.04 * S, 1, 2.5);
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], r: 0.38 * S },
        { op: 'add', pos: [0.22 * S, 0.14 * S, 0.18 * S], r: 0.26 * S },
        { op: 'add', pos: [-0.18 * S, 0.12 * S, -0.20 * S], r: 0.24 * S },
        { op: 'sub', pos: [0.06 * S, 0.42 * S, 0.10 * S], r: 0.14 * S }
    ], { resolution: 14, blend: 0.12 * S, noiseAmp: 0.025 * S })));

    const buttressMeshes = {};
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const bx = sgn * L.buttressX;
        const bMesh = markNamedPart(makeMesh(`arena_buttress_${side}`, buttressGeo, matStone));
        bMesh.position.set(bx, buttressBaseY + L.buttressH * 0.5, 0);
        animGroup.add(bMesh);
        buttressMeshes[side] = bMesh;

        const bCap = makeMesh(`arena_buttress_cap_${side}`, capGeo, matStoneTrim);
        bCap.position.set(bx, buttressBaseY + L.buttressH + 0.08 * S, 0);
        animGroup.add(bCap);

        // Front & Back recessed relief panels (proud of tapered wall)
        const relY = buttressBaseY + L.buttressH * 0.50;
        const taperAtRel = 1 - 0.14 * ((relY - buttressBaseY) / L.buttressH);
        const relZ = L.buttressD * 0.5 * taperAtRel + 0.03 * S;
        for (const sz of [-1, 1]) {
            const rel = makeMesh(`buttress_relief_${side}_${sz > 0 ? 'f' : 'b'}`, reliefGeo, matStoneTrim);
            rel.position.set(bx, relY, sz * relZ);
            if (sz < 0) rel.rotation.y = Math.PI;
            animGroup.add(rel);
            if (sz > 0) {
                mountSurfaceDecal(`arena_crest_${side}`, rel, matCrestDecal, [0.54 * S, 0.54 * S], {
                    face: '+z', insideRecess: true, recessDepth: 0.09 * S, surfaceOffset: 0.008 * S, parent: animGroup
                });
            }
        }

        // Corner stone quoins on outer face
        for (const sz of [-1, 1]) {
            const q = makeMesh(`buttress_quoin_${side}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneTrim);
            q.position.set(bx + sgn * (L.buttressW * 0.44), buttressBaseY + 0.24 * S, sz * (L.buttressD * 0.44));
            animGroup.add(q);
        }

        // Flanking chiseled volcanic rock outcrops seated inside plinth
        for (const sz of [-1, 1]) {
            const rock = makeMesh(`arena_rock_${side}_${sz > 0 ? 'f' : 'b'}`, rockGeo, matStone);
            rock.position.set(
                bx + sgn * (L.buttressW * 0.48),
                L.plinthH + 0.02 * S,
                sz * (L.buttressD * 0.34)
            );
            rock.rotation.y = (sgn * 0.6 + sz * 1.1);
            animGroup.add(rock);
        }
    }
    buttressGeo.dispose(); capGeo.dispose(); reliefGeo.dispose(); quoinGeo.dispose(); rockGeo.dispose();

    // 3. Colossal Curved Bone Ribcage Pairs + Knuckles + Iron Shackles + Dorsal Vertebrae
    const spinePts = [];
    const spineRadii = [];
    const ribHaunchPts = { l: [], r: [] };
    const knuckleGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.05 });
    const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.20 * S, 0.42 * S, 0.04 * S, 1, 2.5));
    const vertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.54 * S, 0.56 * S, 0.08 * S, 2, 2.45, 0.88));

    const zSpan = (L.ribPairs - 1) * L.ribSpacing;
    let frontVertebraPos = [0, L.archCrownY, 0];

    for (let i = 0; i < L.ribPairs; i++) {
        const u = L.ribPairs > 1 ? (i / (L.ribPairs - 1)) * 2 - 1 : 0; // -1 (back) to +1 (front)
        const zBase = u * zSpan * 0.5;
        const archWave = 1.0 - 0.08 * (u * u);
        const crownY = L.archCrownY * archWave;
        const spanHalf = L.ribSpanHalf * (1.0 - 0.04 * (u * u));
        const microTiltZ = (rand() - 0.5) * 0.045;

        spinePts.push([0, crownY - 0.04 * S, zBase]);
        spineRadii.push((0.20 - 0.03 * Math.abs(u)) * S);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const rootX = sgn * (L.buttressX - 0.04 * S);
            const rootY = buttressBaseY + L.buttressH * 0.62;
            const bowX = sgn * (spanHalf + 0.58 * S);
            const shoulderX = sgn * (spanHalf * 0.66);
            const shoulderY = crownY * 0.84;

            const ribPts = [
                [rootX, rootY, zBase],
                [bowX, rootY + (crownY - rootY) * 0.34, zBase + microTiltZ * 0.8 * S],
                [bowX * 0.94, rootY + (crownY - rootY) * 0.66, zBase + microTiltZ * 1.4 * S],
                [shoulderX, shoulderY, zBase + microTiltZ * S],
                [sgn * 0.14 * S, crownY - 0.06 * S, zBase]
            ];
            const ribGeo = makeTaperedTube(
                ribPts,
                [L.rRibBase, L.rRibBase * 0.96, L.rRibMid, L.rRibMid * 0.86, L.rRibTip],
                16, 10,
                { profile: 'd_trim', aspect: 1.28, normalHint: [0, 0, 1] }
            );
            const ribMesh = markNamedPart(makeMesh(`arena_rib_${side}_${i + 1}`, ribGeo, matBone));
            animGroup.add(ribMesh);
            ribGeo.dispose();

            ribHaunchPts[side].push([bowX * 0.93, rootY + (crownY - rootY) * 0.62, zBase]);

            // Bone socket knuckle where rib erupts from buttress cap
            const knuck = makeMesh(`rib_knuckle_${side}_${i + 1}`, knuckleGeo, matBoneDark);
            knuck.position.set(sgn * (L.buttressX + 0.02 * S), buttressBaseY + L.buttressH + 0.14 * S, zBase);
            animGroup.add(knuck);

            // Forged iron shackle bolting rib base to buttress
            const shackle = makeMesh(`rib_shackle_${side}_${i + 1}`, shackleGeo, matIron);
            shackle.position.set(
                sgn * (L.buttressX + 0.18 * S),
                buttressBaseY + L.buttressH + 0.44 * S,
                zBase
            );
            shackle.rotation.z = -sgn * 0.22;
            animGroup.add(shackle);
        }

        // Interlocking dorsal vertebra keystone
        const vert = markNamedPart(makeMesh(`arena_vertebra_${i + 1}`, vertGeo, matBoneDark));
        vert.position.set(0, crownY - 0.02 * S, zBase);
        animGroup.add(vert);

        // Swept-back dorsal neural spine crest
        const spineH = (0.86 + (1 - Math.abs(u)) * 0.34) * S;
        const nSpineGeo = makeTaperedTube(
            [
                [0, crownY + 0.10 * S, zBase],
                [0, crownY + spineH * 0.55, zBase - 0.12 * S],
                [0, crownY + spineH, zBase - 0.28 * S]
            ],
            [0.14 * S, 0.10 * S, 0.035 * S],
            8, 8,
            { profile: 'd_trim', aspect: 1.35, normalHint: [1, 0, 0] }
        );
        const nSpine = makeMesh(`arena_neural_spine_${i + 1}`, nSpineGeo, matBone);
        animGroup.add(nSpine);
        nSpineGeo.dispose();

        if (i === L.ribPairs - 1) {
            frontVertebraPos = [0, crownY, zBase];
        }
    }
    knuckleGeo.dispose(); shackleGeo.dispose(); vertGeo.dispose();

    // Continuous spinal cord beam linking all dorsal vertebrae
    const spineBeamGeo = makeTaperedTube(spinePts, spineRadii, 12, 8, { profile: 'round' });
    const spineBeam = markNamedPart(makeMesh('arena_spine_beam', spineBeamGeo, matBoneDark));
    animGroup.add(spineBeam);
    spineBeamGeo.dispose();

    // Longitudinal forged iron tension struts linking rib haunches
    for (const side of ['l', 'r']) {
        const pts = ribHaunchPts[side];
        for (let i = 0; i < pts.length - 1; i++) {
            makeStrutBetween(
                `rib_brace_rod_${side}_${i + 1}`,
                pts[i], pts[i + 1],
                0.055 * S, matIron,
                { parent: animGroup, embed: 0.05 * S }
            );
        }
    }

    // 4. Front Hero Horned Keystone Crest & Glowing Arena Rune Core
    const crestZ = frontVertebraPos[2] + 0.32 * S;
    const crestY = frontVertebraPos[1] - 0.04 * S;
    const crownShield = markNamedPart(makeMesh(
        'arena_crown_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.92 * S, 0.42 * S, 0.08 * S, 2, 2.45, 0.82)),
        matIron
    ));
    crownShield.position.set(0, crestY, crestZ);
    animGroup.add(crownShield);

    const runeCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.24 * S, 0)));
    const runeCore = markNamedPart(makeMesh('arena_crown_rune_core', runeCoreGeo, matEmber, false));
    runeCore.position.set(0, crestY + 0.02 * S, crestZ + 0.20 * S);
    runeCore.scale.set(0.92, 1.35, 0.65);
    animGroup.add(runeCore);
    runeCoreGeo.dispose();

    const crestStudGeo = new THREE.SphereGeometry(0.06 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tuskGeo = makeTaperedTube(
            [
                [sx * 0.36 * S, crestY + 0.18 * S, crestZ + 0.04 * S],
                [sx * 0.92 * S, crestY + 0.44 * S, crestZ + 0.24 * S],
                [sx * 1.18 * S, crestY + 0.92 * S, crestZ + 0.14 * S]
            ],
            [0.14 * S, 0.095 * S, 0.03 * S],
            10, 8,
            { profile: 'round' }
        );
        const tusk = makeMesh(`crown_tusk_${sx > 0 ? 'l' : 'r'}`, tuskGeo, matBone);
        animGroup.add(tusk);
        tuskGeo.dispose();

        const stud = makeMesh(`crown_brass_stud_${sx > 0 ? 'l' : 'r'}`, crestStudGeo, matBrass);
        stud.position.set(sx * 0.38 * S, crestY - 0.24 * S, crestZ + 0.21 * S);
        animGroup.add(stud);
    }
    crestStudGeo.dispose();

    // 5. Toggleable Hero Props: Twin Front Fire Braziers + Asymmetric War Banner & Rear Tether
    if (L.hasBraziersAndBanner) {
        const brazierPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.56 * S, 0.68 * S, 0.06 * S, 2, 2.45, 0.88));
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.24 * S, 0],
            [0.36 * S, 0.12 * S],
            [0.44 * S, 0.30 * S],
            [0.38 * S, 0.32 * S],
            [0.28 * S, 0.16 * S],
            [0, 0.14 * S]
        ], 12);
        const coalGeo = makeFaceted(makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.18, scaleY: 0.62, scaleZ: 1.18 }));
        const flameGeo = makeFaceted(new THREE.ConeGeometry(0.19 * S, 0.52 * S, 6));

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const bGroup = new THREE.Group();
            bGroup.name = `arena_brazier_${side}`;

            const ped = makeMesh(`brazier_pedestal_${side}`, brazierPedGeo, matStoneTrim);
            ped.position.set(0, 0.28 * S, 0);
            bGroup.add(ped);

            const bowl = makeMesh(`brazier_bowl_${side}`, bowlGeo, matIron);
            bowl.position.set(0, 0.72 * S, 0);
            bGroup.add(bowl);

            for (let li = 0; li < 3; li++) {
                const ang = (li / 3) * Math.PI * 2 + 0.4;
                makeStrutBetween(
                    `brazier_leg_${side}_${li + 1}`,
                    [Math.cos(ang) * 0.22 * S, 0.52 * S, Math.sin(ang) * 0.22 * S],
                    [Math.cos(ang) * 0.34 * S, 0.86 * S, Math.sin(ang) * 0.34 * S],
                    0.032 * S, matIron,
                    { parent: bGroup, embed: 0.03 * S }
                );
            }

            const coals = makeMesh(`brazier_coals_${side}`, coalGeo, matEmber, false);
            coals.position.set(0, 0.90 * S, 0);
            bGroup.add(coals);

            const flame = makeMesh(`brazier_flame_${side}`, flameGeo, matEmber, false);
            flame.position.set(0, 1.18 * S, 0);
            bGroup.add(flame);

            placeOnPlinth(bGroup, plinth, {
                xRatio: sgn * 0.72,
                zRatio: 0.80,
                margin: 0.14 * S,
                embed: 0.03 * S
            });
            markNamedPart(bGroup);
            animGroup.add(bGroup);

            addSocket(`vfx_emitter_${side}`, animGroup, [bGroup.position.x, bGroup.position.y + 1.05 * S, bGroup.position.z], [0, 0, 0], {
                accepts: ['vfx_status']
            });
        }
        brazierPedGeo.dispose(); bowlGeo.dispose(); coalGeo.dispose(); flameGeo.dispose();

        // Hero Asymmetric Gladiator War Banner on Left (+X) Outer Buttress
        const poleX = L.buttressX + L.buttressW * 0.34;
        const poleZ = L.buttressD * 0.28;
        const poleBotY = buttressBaseY + L.buttressH - 0.10 * S;
        const poleTopY = buttressBaseY + L.buttressH + 2.45 * S;
        makeStrutBetween('banner_pole', [poleX, poleBotY, poleZ], [poleX, poleTopY, poleZ], 0.048 * S, matIron, { parent: animGroup, embed: 0.06 * S });

        const barY = poleTopY - 0.22 * S;
        makeStrutBetween('banner_crossbar', [poleX - 0.04 * S, barY, poleZ], [poleX + 0.88 * S, barY, poleZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.10 * S, 0.30 * S, 6)));
        const finial = makeMesh('banner_finial', finialGeo, matBrass);
        finial.position.set(poleX, poleTopY + 0.12 * S, poleZ);
        animGroup.add(finial);
        finialGeo.dispose();

        const bannerGeo = makeSubdividedSheet(0.76 * S, 1.48 * S, 0.024 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.10 * S, pleatAmp: 0.035 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('arena_war_banner', bannerGeo, matBanner));
        bannerMesh.position.set(poleX + 0.44 * S, barY - 0.06 * S, poleZ);
        animGroup.add(bannerMesh);
        bannerGeo.dispose();

        for (const dx of [0.16 * S, 0.72 * S]) {
            makeStrutBetween(
                `banner_ring_${dx > 0.4 * S ? 'outer' : 'inner'}`,
                [poleX + dx, barY, poleZ],
                [poleX + dx, barY - 0.10 * S, poleZ],
                0.018 * S, matBrass,
                { parent: animGroup, embed: 0.015 * S }
            );
        }

        // Asymmetric Right (-X) Rear Iron Tether Post & Anchor Chain
        const postX = -(L.buttressX + L.buttressW * 0.48);
        const postZ = -L.buttressD * 0.32;
        makeStrutBetween(
            'arena_tether_post',
            [postX, L.plinthH - 0.04 * S, postZ],
            [postX - 0.14 * S, L.plinthH + 0.86 * S, postZ - 0.10 * S],
            0.065 * S, matIron,
            { parent: animGroup, embed: 0.05 * S }
        );
        makeStrutBetween(
            'arena_tether_chain',
            [postX - 0.12 * S, L.plinthH + 0.74 * S, postZ - 0.08 * S],
            ribHaunchPts.r[0],
            0.036 * S, matIron,
            { parent: animGroup, embed: 0.05 * S }
        );
    }

    // 6. Mandatory Sockets & Walk-Through Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.walkwayH, L.plinthD * 0.5 + 0.38 * S], [0, 0, 0], {
        accepts: ['character_npc']
    });
    addSocket('roof_mount', animGroup, [0, L.archCrownY + 1.15 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    // 3-piece walk-through archway colliders (left buttress+ribs, right buttress+ribs, overhead spine crown)
    addCollider({
        name: 'col_arch_pillar_l',
        type: 'box',
        parentNode: animGroup,
        center: [L.buttressX, L.archCrownY * 0.44, 0],
        halfExtents: [L.buttressW * 0.56, L.archCrownY * 0.44, L.buttressD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_pillar_r',
        type: 'box',
        parentNode: animGroup,
        center: [-L.buttressX, L.archCrownY * 0.44, 0],
        halfExtents: [L.buttressW * 0.56, L.archCrownY * 0.44, L.buttressD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.archCrownY, 0],
        halfExtents: [L.ribSpanHalf * 0.85, 0.58 * S, L.buttressD * 0.52],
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