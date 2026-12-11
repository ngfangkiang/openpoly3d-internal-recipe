// Asset: siege_tower_frame | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Tapered medieval timber siege tower frame with iron-rimmed wheels, X-bracing, ladders & articulated boarding drawbridge.
// Unified vinyl_chibi proportions, 4-view detail, localized night embers, and zeroed rest-pose rig hierarchy.

export const meta = {
    id: 'siege_tower_frame',
    name: 'Medieval Siege Tower Frame',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['siege_structure', 'articulated_drawbridge', 'climbable_tiers', 'night_brazier', 'equippable_sockets'],
    sceneTags: ['siege_tower', 'tower', 'medieval', 'timber', 'frame', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironwood_crimson', options: ['ironwood_crimson', 'oak_royal', 'charred_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tiers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasArmorCladding: { type: 'boolean', group: 'structure', default: true },
        rampOpen: { type: 'number', group: 'state', default: 0.25, min: 0, max: 1, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironwood Siege Frame', values: { colorway: 'ironwood_crimson', accentColor: '', tiers: 3, hasArmorCladding: true, rampOpen: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Assault Frame', values: { colorway: 'oak_royal', accentColor: '', tiers: 2, hasArmorCladding: false, rampOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Belfry Tower', values: { colorway: 'ironwood_crimson', accentColor: '', tiers: 4, hasArmorCladding: true, rampOpen: 0.5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Siege Assault', values: { colorway: 'charred_amber', accentColor: '#FF9E2C', tiers: 3, hasArmorCladding: true, rampOpen: 0.75, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Timber Skeleton', values: { colorway: 'oak_royal', accentColor: '#E6B84C', tiers: 3, hasArmorCladding: false, rampOpen: 1.0, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['battering_ram_shed', 'medieval_trebuchet_frame', 'castle_palisade_wall', 'siege_mantlet_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
        makeSubdividedSheet, bindAutoSkinByAxis, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironwood_crimson', 'oak_royal', 'charred_amber'], 'ironwood_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tiers = clampInt(options.tiers, 2, 4, 3);
    const hasArmorCladding = options.hasArmorCladding !== undefined ? Boolean(options.hasArmorCladding) : true;
    const rampOpen = clamp(options.rampOpen, 0, 1, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tiers, hasArmorCladding, rampOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironwood_crimson: {
            timber: '#7A4E2B', plank: '#9C6B3F', darkWood: '#52321A',
            iron: '#3A414A', brass: '#D4A24C', cloth: '#B8333E', rope: '#C9AE7E', glow: '#FF9E2C'
        },
        oak_royal: {
            timber: '#8A5C34', plank: '#B27E4C', darkWood: '#5E3D20',
            iron: '#424B56', brass: '#E2B454', cloth: '#2B5EA8', rope: '#D4BA8B', glow: '#FFBE42'
        },
        charred_amber: {
            timber: '#563A26', plank: '#725036', darkWood: '#382518',
            iron: '#2E343D', brass: '#C8923E', cloth: '#9E3E26', rope: '#B49A6E', glow: '#FF8A22'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironwood_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 1.48 * S;
    const rWheel = 0.44 * S;
    const deck0Y = rWheel + 0.26 * S;
    const topDeckY = deck0Y + tiers * tierH;
    const parapetH = 0.96 * S;

    const L = strictLayout({
        S,
        tiers,
        hasArmorCladding,
        rampOpen,
        rWheel,
        wheelW: 0.24 * S,
        rAxle: 0.085 * S,
        axleY: rWheel,
        baseW: 2.52 * S,
        baseD: 2.86 * S,
        topW: 1.96 * S,
        topD: 2.18 * S,
        wheelX: 1.44 * S,
        axleZ: 0.98 * S,
        tierH,
        deck0Y,
        topDeckY,
        parapetH,
        parapetTopY: topDeckY + parapetH,
        gallowsY: topDeckY + parapetH + 0.56 * S,
        postW: 0.19 * S,
        beamW: 0.15 * S,
        braceW: 0.10 * S,
        rampW: 1.42 * S,
        rampLen: 1.72 * S,
        rampThick: 0.10 * S
    });

    const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: weatherMode });
    const matPlank = makeMat('mat_tower_plank', 'primary_surface', { color: pal.plank, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: weatherMode });
    const matDarkWood = makeMat('mat_tower_dark_wood', 'secondary_trim', { color: pal.darkWood, roughness: 0.80, metalness: 0.03, microKind: 'wood', weathering: weatherMode });
    const matWheelWood = makeMat('mat_tower_wheel_wood', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_y' });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal' });
    const matTire = makeMat('mat_tower_tire', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_tower_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matEmber = makeMat('mat_tower_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironwood_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_plank) matByName.mat_tower_plank.color.set(p.plank);
        if (matByName.mat_tower_dark_wood) matByName.mat_tower_dark_wood.color.set(p.darkWood);
        if (matByName.mat_tower_wheel_wood) matByName.mat_tower_wheel_wood.color.set(p.timber);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_tire) matByName.mat_tower_tire.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_rope) matByName.mat_tower_rope.color.set(p.rope);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.cloth);
        if (matByName.mat_tower_ember) {
            matByName.mat_tower_ember.color.set(g);
            setDayEmissive(matByName.mat_tower_ember, g, 0.24);
            setNightEmissive(matByName.mat_tower_ember, g, 1.55);
        }
    });

    const evalHalfW = (y) => {
        const t = clamp((y - L.deck0Y) / (L.topDeckY - L.deck0Y), 0, 1.25, 0);
        return (L.baseW + (L.topW - L.baseW) * t) * 0.5;
    };
    const evalHalfD = (y) => {
        const t = clamp((y - L.deck0Y) / (L.topDeckY - L.deck0Y), 0, 1.25, 0);
        return (L.baseD + (L.topD - L.baseD) * t) * 0.5;
    };

    const upVec = new THREE.Vector3(0, 1, 0);
    const placeBeam = (name, pA, pB, w, d, mat, parent = animGroup, embed = 0.02 * S) => {
        const vA = new THREE.Vector3(pA[0], pA[1], pA[2]);
        const vB = new THREE.Vector3(pB[0], pB[1], pB[2]);
        const dir = vB.clone().sub(vA);
        const len = dir.length() + embed * 2;
        const geo = bakeConvexEdgeHighlight(makeRoundedBox(w, len, d, Math.min(w, d) * 0.16, 1, 2.5));
        const mesh = makeMesh(name, geo, mat);
        mesh.position.copy(vA).add(vB).multiplyScalar(0.5);
        mesh.quaternion.setFromUnitVectors(upVec, dir.normalize());
        parent.add(mesh);
        return mesh;
    };

    // 1. Heavy Chassis Sills, Crossbeams, Axles & 4 Iron-Rimmed Siege Wheels
    const chassisSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, L.baseD + 0.52 * S, 0.035 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const sill = markNamedPart(makeMesh(`chassis_sill_${sx > 0 ? 'l' : 'r'}`, chassisSillGeo, matDarkWood));
        sill.position.set(sx * (L.baseW * 0.5), L.deck0Y - 0.12 * S, 0);
        animGroup.add(sill);
    }
    chassisSillGeo.dispose();

    const chassisCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.34 * S, 0.20 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    for (const [ci, cz] of [[1, L.axleZ], [2, 0], [3, -L.axleZ]]) {
        const cross = makeMesh(`chassis_crossbeam_${ci}`, chassisCrossGeo, matTimber);
        cross.position.set(0, L.deck0Y - 0.10 * S, cz);
        animGroup.add(cross);
    }
    chassisCrossGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.24 * S, 0.30 * S, 0.03 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const az = sz * L.axleZ;
        makeStrutBetween(`siege_axle_${sz > 0 ? 'f' : 'b'}`, [-L.wheelX - 0.14 * S, L.axleY, az], [L.wheelX + 0.14 * S, L.axleY, az], L.rAxle, matDarkWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 10 });
        for (const sx of [-1, 1]) {
            const bolster = makeMesh(`axle_bolster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bolsterGeo, matIron);
            bolster.position.set(sx * (L.baseW * 0.5), L.axleY + 0.08 * S, az);
            animGroup.add(bolster);
        }
    }
    bolsterGeo.dispose();

    const wheelDiscGeo = makeLatheProfile([
        [0, -L.wheelW * 0.48],
        [L.rWheel * 0.34, -L.wheelW * 0.48],
        [L.rWheel * 0.38, -L.wheelW * 0.36],
        [L.rWheel * 0.88, -L.wheelW * 0.36],
        [L.rWheel * 0.92, -L.wheelW * 0.44],
        [L.rWheel * 0.92, L.wheelW * 0.44],
        [L.rWheel * 0.88, L.wheelW * 0.36],
        [L.rWheel * 0.38, L.wheelW * 0.36],
        [L.rWheel * 0.34, L.wheelW * 0.48],
        [0, L.wheelW * 0.48]
    ], 18);
    const tireBandGeo = makeLatheProfile([
        [L.rWheel * 0.91, -L.wheelW * 0.48],
        [L.rWheel, -L.wheelW * 0.46],
        [L.rWheel, L.wheelW * 0.46],
        [L.rWheel * 0.91, L.wheelW * 0.48],
        [L.rWheel * 0.91, -L.wheelW * 0.48]
    ], 18);
    const hubCapGeo = makeLatheProfile([
        [0, -L.wheelW * 0.62],
        [L.rWheel * 0.24, -L.wheelW * 0.60],
        [L.rWheel * 0.28, -L.wheelW * 0.44],
        [L.rWheel * 0.28, L.wheelW * 0.44],
        [L.rWheel * 0.24, L.wheelW * 0.60],
        [0, L.wheelW * 0.62]
    ], 12);
    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW * 1.05, 0.14 * S, 0.24 * S, 0.02 * S, 1, 2.4));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const wx = sx * L.wheelX;
            const wz = sz * L.axleZ;
            const wDisc = markNamedPart(makeMesh(`siege_wheel_${tag}`, wheelDiscGeo, matWheelWood));
            wDisc.position.set(wx, L.axleY, wz);
            wDisc.rotation.z = Math.PI * 0.5;
            const wTire = makeMesh(`siege_tire_${tag}`, tireBandGeo, matTire);
            wTire.position.set(wx, L.axleY, wz);
            wTire.rotation.z = Math.PI * 0.5;
            const wHub = makeMesh(`siege_hub_${tag}`, hubCapGeo, matBrass);
            wHub.position.set(wx, L.axleY, wz);
            wHub.rotation.z = Math.PI * 0.5;
            const chock = makeMesh(`wheel_chock_${tag}`, chockGeo, matDarkWood);
            chock.position.set(wx, 0.07 * S, wz + sz * (L.rWheel * 0.72));
            animGroup.add(wDisc, wTire, wHub, chock);
        }
    }
    wheelDiscGeo.dispose(); tireBandGeo.dispose(); hubCapGeo.dispose(); chockGeo.dispose();

    // 2. Tapered 4-Corner Heavy Timber Posts & Corner Iron Gussets
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.05 * S, 0.16 * S, L.postW + 0.05 * S, 0.02 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const topY = sz > 0 ? L.gallowsY : L.parapetTopY;
            const pBot = [sx * evalHalfW(L.deck0Y), L.deck0Y - 0.08 * S, sz * evalHalfD(L.deck0Y)];
            const pTop = [sx * evalHalfW(topY), topY, sz * evalHalfD(topY)];
            const post = markNamedPart(placeBeam(`corner_post_${tag}`, pBot, pTop, L.postW, L.postW, matTimber, animGroup, 0.03 * S));
            void post;
            for (let t = 0; t <= L.tiers; t++) {
                const ty = L.deck0Y + t * L.tierH;
                const gusset = makeMesh(`corner_gusset_${tag}_t${t}`, gussetGeo, matIron);
                gusset.position.set(sx * evalHalfW(ty), ty, sz * evalHalfD(ty));
                animGroup.add(gusset);
            }
        }
    }
    gussetGeo.dispose();

    // 3. Multi-Tier Horizontal Ledgers, Slatted Timber Decks, X-Bracing & Interior Climbing Ladders
    const rivetGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.055 * S, 0.015 * S, 1, 2.4);
    for (let t = 0; t <= L.tiers; t++) {
        const ty = L.deck0Y + t * L.tierH;
        const hw = evalHalfW(ty);
        const hd = evalHalfD(ty);

        // Perimeter ledger beams
        placeBeam(`ledger_front_t${t}`, [-hw, ty, hd], [hw, ty, hd], L.beamW, L.beamW, matTimber);
        placeBeam(`ledger_back_t${t}`, [-hw, ty, -hd], [hw, ty, -hd], L.beamW, L.beamW, matTimber);
        placeBeam(`ledger_left_t${t}`, [hw, ty, -hd], [hw, ty, hd], L.beamW, L.beamW, matTimber);
        placeBeam(`ledger_right_t${t}`, [-hw, ty, -hd], [-hw, ty, hd], L.beamW, L.beamW, matTimber);

        // Slatted deck planks (leave interior ladder hatch on intermediate tiers)
        const plankCount = 6;
        const deckSpanD = (hd - L.postW * 0.55) * 2;
        const plankD = (deckSpanD / plankCount) * 0.86;
        const deckW = (hw - L.postW * 0.45) * 2;
        const hatchSide = (t % 2 === 0) ? 1 : -1;
        for (let pi = 0; pi < plankCount; pi++) {
            const pz = -deckSpanD * 0.5 + (pi + 0.5) * (deckSpanD / plankCount);
            const isHatchRow = t > 0 && t < L.tiers && pi >= 4;
            const pw = isHatchRow ? deckW * 0.56 : deckW;
            const px = isHatchRow ? -hatchSide * (deckW * 0.22) : 0;
            const pMesh = makeMesh(`deck_plank_t${t}_${pi}`, makeRoundedBox(pw, 0.075 * S, plankD, 0.014 * S, 1, 2.45), matPlank);
            pMesh.position.set(px, ty + 0.065 * S, pz);
            pMesh.rotation.z = (rand() - 0.5) * 0.025;
            animGroup.add(pMesh);
        }

        // Bay diagonal X-bracing & interior ladders between tier t and t+1
        if (t < L.tiers) {
            const y0 = ty + 0.06 * S;
            const y1 = ty + L.tierH - 0.06 * S;
            const hw0 = evalHalfW(y0), hd0 = evalHalfD(y0);
            const hw1 = evalHalfW(y1), hd1 = evalHalfD(y1);
            const xOff = 0.016 * S;

            // Left & Right side X-braces
            for (const sx of [-1, 1]) {
                const sTag = sx > 0 ? 'l' : 'r';
                placeBeam(`xbrace_${sTag}_a_t${t}`, [sx * (hw0 + xOff), y0, -hd0], [sx * (hw1 + xOff), y1, hd1], L.braceW, L.braceW, matDarkWood);
                placeBeam(`xbrace_${sTag}_b_t${t}`, [sx * (hw0 - xOff), y0, hd0], [sx * (hw1 - xOff), y1, -hd1], L.braceW, L.braceW, matDarkWood);
                const rBolt = makeMesh(`xbrace_bolt_${sTag}_t${t}`, rivetGeo, matBrass);
                rBolt.position.set(sx * ((hw0 + hw1) * 0.5 + xOff * 2.2), (y0 + y1) * 0.5, 0);
                animGroup.add(rBolt);
            }
            // Rear face X-braces (keep ground tier rear open for troop entry)
            if (t > 0) {
                placeBeam(`xbrace_back_a_t${t}`, [-hw0, y0, -(hd0 + xOff)], [hw1, y1, -(hd1 + xOff)], L.braceW, L.braceW, matDarkWood);
                placeBeam(`xbrace_back_b_t${t}`, [hw0, y0, -(hd0 - xOff)], [-hw1, y1, -(hd1 - xOff)], L.braceW, L.braceW, matDarkWood);
            }
            // Front face X-braces on every bay
            placeBeam(`xbrace_front_a_t${t}`, [-hw0, y0, hd0 + xOff], [hw1, y1, hd1 + xOff], L.braceW, L.braceW, matDarkWood);
            placeBeam(`xbrace_front_b_t${t}`, [hw0, y0, hd0 - xOff], [-hw1, y1, hd1 - xOff], L.braceW, L.braceW, matDarkWood);

            // Interior climbing ladder
            const ladX = (t % 2 === 0 ? -1 : 1) * (hw1 * 0.42);
            const ladZBot = -hd0 * 0.34;
            const ladZTop = -hd1 * 0.62;
            const ladHalfW = 0.22 * S;
            for (const ls of [-1, 1]) {
                placeBeam(`ladder_rail_t${t}_${ls > 0 ? 'l' : 'r'}`, [ladX + ls * ladHalfW, ty + 0.08 * S, ladZBot], [ladX + ls * ladHalfW, ty + L.tierH + 0.22 * S, ladZTop], 0.055 * S, 0.055 * S, matTimber);
            }
            const rungCount = 4;
            for (let ri = 0; ri < rungCount; ri++) {
                const rf = (ri + 0.5) / rungCount;
                const ry = ty + 0.14 * S + rf * (L.tierH - 0.10 * S);
                const rz = ladZBot + (ladZTop - ladZBot) * rf;
                makeStrutBetween(`ladder_rung_t${t}_${ri}`, [ladX - ladHalfW, ry, rz], [ladX + ladHalfW, ry, rz], 0.026 * S, matPlank, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
            }
        }
    }
    rivetGeo.dispose();

    // 4. Top Battlement Parapet, Crenellations & Overhead Winch Gallows
    const topHW = evalHalfW(L.topDeckY);
    const topHD = evalHalfD(L.topDeckY);
    const paraHW = evalHalfW(L.parapetTopY);
    const paraHD = evalHalfD(L.parapetTopY);

    placeBeam('parapet_rail_l', [paraHW, L.parapetTopY, -paraHD], [paraHW, L.parapetTopY, paraHD], 0.13 * S, 0.13 * S, matTimber);
    placeBeam('parapet_rail_r', [-paraHW, L.parapetTopY, -paraHD], [-paraHW, L.parapetTopY, paraHD], 0.13 * S, 0.13 * S, matTimber);
    placeBeam('parapet_rail_b', [-paraHW, L.parapetTopY, -paraHD], [paraHW, L.parapetTopY, -paraHD], 0.13 * S, 0.13 * S, matTimber);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.parapetH * 0.92, 0.42 * S, 0.02 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const [mi, mz] of [[1, -paraHD * 0.56], [2, 0], [3, paraHD * 0.56]]) {
            const m = makeMesh(`parapet_merlon_${sx > 0 ? 'l' : 'r'}_${mi}`, merlonGeo, matPlank);
            m.position.set(sx * (paraHW + 0.04 * S), L.topDeckY + L.parapetH * 0.48, mz);
            animGroup.add(m);
        }
    }
    merlonGeo.dispose();

    const rearMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, L.parapetH * 0.92, 0.11 * S, 0.02 * S, 1, 2.5));
    for (const [mi, mx] of [[1, -paraHW * 0.52], [2, 0], [3, paraHW * 0.52]]) {
        const rm = makeMesh(`parapet_merlon_b_${mi}`, rearMerlonGeo, matPlank);
        rm.position.set(mx, L.topDeckY + L.parapetH * 0.48, -(paraHD + 0.04 * S));
        animGroup.add(rm);
    }
    rearMerlonGeo.dispose();

    // Overhead winch crossbar & windlass drum
    const gallowsHW = evalHalfW(L.gallowsY);
    const gallowsHD = evalHalfD(L.gallowsY);
    const gallowsCross = markNamedPart(placeBeam('winch_gallows_beam', [-gallowsHW - 0.14 * S, L.gallowsY, gallowsHD], [gallowsHW + 0.14 * S, L.gallowsY, gallowsHD], 0.17 * S, 0.17 * S, matDarkWood));
    void gallowsCross;
    for (const sx of [-1, 1]) {
        placeBeam(`gallows_brace_${sx > 0 ? 'l' : 'r'}`, [sx * paraHW, L.parapetTopY, paraHD * 0.35], [sx * gallowsHW, L.gallowsY - 0.06 * S, gallowsHD], 0.10 * S, 0.10 * S, matTimber);
    }

    const winchDrum = markNamedPart(makeMesh('winch_windlass_drum', makeLatheProfile([
        [0, -gallowsHW * 0.72],
        [0.14 * S, -gallowsHW * 0.72],
        [0.14 * S, -gallowsHW * 0.60],
        [0.10 * S, -gallowsHW * 0.56],
        [0.10 * S, gallowsHW * 0.56],
        [0.14 * S, gallowsHW * 0.60],
        [0.14 * S, gallowsHW * 0.72],
        [0, gallowsHW * 0.72]
    ], 14), matDarkWood));
    winchDrum.position.set(0, L.gallowsY - 0.18 * S, gallowsHD - 0.16 * S);
    winchDrum.rotation.z = Math.PI * 0.5;
    animGroup.add(winchDrum);

    // 5. Articulated Front Boarding Drawbridge (Zeroed Rest Pose Pivot + Offset Sink)
    const rampPivotY = L.topDeckY + 0.06 * S;
    const rampPivotZ = topHD + 0.05 * S;
    const drawbridgePivot = mountPivotAtLocal('drawbridge_pivot', animGroup, [0, rampPivotY, rampPivotZ], {
        role: 'hinge_ramp',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 95] },
        defaultOpenRatio: rampOpen
    });
    const rampOpenRad = rampOpen * (Math.PI * 0.5);
    const drawbridgeHost = makeOffsetGroup(drawbridgePivot, 'drawbridge_open_offset', { rot: [rampOpenRad, 0, 0] });

    const rampDeck = markNamedPart(makeMesh('drawbridge_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampLen, L.rampThick, 0.022 * S, 2, 2.45)), matPlank));
    rampDeck.position.set(0, L.rampLen * 0.5, 0);
    drawbridgeHost.add(rampDeck);

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.rampLen + 0.04 * S, L.rampThick + 0.04 * S, 0.02 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const stile = makeMesh(`drawbridge_stile_${sx > 0 ? 'l' : 'r'}`, stileGeo, matDarkWood);
        stile.position.set(sx * (L.rampW * 0.5 - 0.04 * S), L.rampLen * 0.5, 0);
        drawbridgeHost.add(stile);
    }
    stileGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rampW + 0.04 * S, 0.11 * S, L.rampThick + 0.05 * S, 0.016 * S, 1, 2.5));
    for (const [si, sy] of [[1, 0.16 * S], [2, L.rampLen * 0.5], [3, L.rampLen - 0.16 * S]]) {
        const strap = makeMesh(`drawbridge_iron_strap_${si}`, strapGeo, matIron);
        strap.position.set(0, sy, 0);
        drawbridgeHost.add(strap);
    }
    strapGeo.dispose();

    // 512px Heraldic Siege Crest on outer (+Z) drawbridge face
    const heraldryMat = makeCanvasDecal('mat_siege_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: '#E6B84C', accentColor: pal.darkWood
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('drawbridge_heraldic_crest', rampDeck, heraldryMat, [L.rampW * 0.54, L.rampW * 0.54], {
        face: '+z', surfaceOffset: 0.008 * S, parent: drawbridgeHost
    });

    // Dynamic taut drawbridge lift chains (computed cleanly at current rampOpenRad)
    const ringLocalY = L.rampLen * 0.78;
    const ringLocalZ = -L.rampThick * 0.52;
    const ringWorldY = rampPivotY + ringLocalY * Math.cos(rampOpenRad) - ringLocalZ * Math.sin(rampOpenRad);
    const ringWorldZ = rampPivotZ + ringLocalY * Math.sin(rampOpenRad) + ringLocalZ * Math.cos(rampOpenRad);
    const sheaveY = L.gallowsY - 0.12 * S;
    const sheaveZ = gallowsHD + 0.02 * S;

    const ringGeo = makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.025 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const rx = sx * (L.rampW * 0.44);
        const ring = makeMesh(`drawbridge_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
        ring.position.set(rx, ringLocalY, ringLocalZ);
        drawbridgeHost.add(ring);
        makeStrutBetween(`drawbridge_chain_${sx > 0 ? 'l' : 'r'}`, [rx, sheaveY, sheaveZ], [rx, ringWorldY, ringWorldZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    }
    ringGeo.dispose();

    // 6. Optional Structure Assembly: Mantlet Armor Cladding, Skinned War Banner, Side Lantern & Supply Bundle
    if (hasArmorCladding) {
        // Front & side upper timber mantlet armor panels with iron reinforcement bands
        const topBay = L.tiers - 1;
        const bayY0 = L.deck0Y + topBay * L.tierH + 0.16 * S;
        const bayH = L.tierH * 0.72;
        const bayMidY = bayY0 + bayH * 0.5;
        const bayHW = evalHalfW(bayMidY);
        const bayHD = evalHalfD(bayMidY);

        const sideMantletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, bayH, bayHD * 1.62, 0.02 * S, 1, 2.5));
        const sideBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.09 * S, bayHD * 1.66, 0.016 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const panel = markNamedPart(makeMesh(`mantlet_shield_${sTag}`, sideMantletGeo, matTimber));
            panel.position.set(sx * (bayHW + 0.10 * S), bayMidY, 0);
            const band = makeMesh(`mantlet_band_${sTag}`, sideBandGeo, matIron);
            band.position.set(sx * (bayHW + 0.105 * S), bayMidY, 0);
            animGroup.add(panel, band);
        }
        sideMantletGeo.dispose(); sideBandGeo.dispose();

        // Front lower assault shield apron
        const apronY = L.deck0Y + L.tierH * 0.54;
        const apronHW = evalHalfW(apronY);
        const apronHD = evalHalfD(apronY);
        const frontApron = markNamedPart(makeMesh('front_mantlet_apron', bakeConvexEdgeHighlight(makeRoundedBox(apronHW * 1.72, L.tierH * 0.68, 0.09 * S, 0.02 * S, 1, 2.5)), matTimber));
        frontApron.position.set(0, apronY, apronHD + 0.11 * S);
        const frontBand = makeMesh('front_mantlet_band', bakeConvexEdgeHighlight(makeRoundedBox(apronHW * 1.76, 0.10 * S, 0.115 * S, 0.016 * S, 1, 2.5)), matIron);
        frontBand.position.set(0, apronY, apronHD + 0.115 * S);
        animGroup.add(frontApron, frontBand);

        // Hero Asymmetric Accent 1: Top-left (+X, -Z) Skinned War Pennant Flag (flag_1..3_bone)
        const poleX = paraHW + 0.06 * S;
        const poleZ = -paraHD;
        const poleBotY = L.parapetTopY - 0.12 * S;
        const poleTopY = L.parapetTopY + 1.56 * S;
        makeStrutBetween('war_banner_pole', [poleX, poleBotY, poleZ], [poleX, poleTopY, poleZ], 0.036 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
        const finial = makeMesh('war_banner_finial', makeLatheProfile([[0, 0], [0.065 * S, 0.04 * S], [0.045 * S, 0.11 * S], [0, 0.19 * S]], 10), matBrass);
        finial.position.set(poleX, poleTopY - 0.02 * S, poleZ);
        animGroup.add(finial);

        const flagGeo = makeSubdividedSheet(0.46 * S, 1.05 * S, 0.016 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.58,
            curveZ: -0.14 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('siege_war_banner', flagGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup, ignoreGroundAlign: true
        });
        flagRig.group.position.set(poleX + 0.02 * S, poleTopY - 0.08 * S, poleZ - 0.04 * S);
        flagRig.group.rotation.y = Math.PI * 0.5;
        flagRig.mesh.receiveShadow = false;

        // Hero Asymmetric Accent 2: Top-right (-X, +Z) Hanging Iron War Lantern Brazier
        const lanBaseX = -gallowsHW;
        const lanBaseY = L.gallowsY - 0.06 * S;
        const lanBaseZ = gallowsHD;
        const lanTipX = lanBaseX - 0.52 * S;
        makeStrutBetween('lantern_jib_arm', [lanBaseX + 0.04 * S, lanBaseY, lanBaseZ], [lanTipX, lanBaseY + 0.06 * S, lanBaseZ], 0.034 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_jib_brace', [lanBaseX + 0.04 * S, lanBaseY - 0.34 * S, lanBaseZ], [lanTipX + 0.12 * S, lanBaseY + 0.04 * S, lanBaseZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_hang_chain', [lanTipX, lanBaseY + 0.06 * S, lanBaseZ], [lanTipX, lanBaseY - 0.24 * S, lanBaseZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanCap = makeMesh('war_lantern_cap', makeLatheProfile([[0, 0], [0.18 * S, 0], [0.14 * S, 0.07 * S], [0, 0.14 * S]], 10), matIron);
        lanCap.position.set(lanTipX, lanBaseY - 0.32 * S, lanBaseZ);
        const lanCore = markNamedPart(makeMesh('war_lantern_core', makeRoundedBox(0.20 * S, 0.24 * S, 0.20 * S, 0.04 * S, 1, 2.4), matEmber, false));
        lanCore.position.set(lanTipX, lanBaseY - 0.44 * S, lanBaseZ);
        const lanBase = makeMesh('war_lantern_base', makeRoundedBox(0.26 * S, 0.07 * S, 0.26 * S, 0.02 * S, 1, 2.5), matIron);
        lanBase.position.set(lanTipX, lanBaseY - 0.58 * S, lanBaseZ);
        animGroup.add(lanCap, lanCore, lanBase);

        // Hero Asymmetric Accent 3: Base-Deck Coiled Rope & Spare Siege Timber Crate
        const crate = makeMesh('deck_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.42 * S, 0.58 * S, 0.03 * S, 1, 2.5)), matDarkWood);
        crate.position.set(-L.baseW * 0.28, L.deck0Y + 0.30 * S, L.baseD * 0.18);
        crate.rotation.y = 0.14;
        const ropeCoil = makeMesh('deck_rope_coil', makeLatheProfile([
            [0.09 * S, 0], [0.22 * S, 0], [0.24 * S, 0.09 * S], [0.21 * S, 0.18 * S], [0.10 * S, 0.18 * S], [0.09 * S, 0]
        ], 14), matRope);
        ropeCoil.position.set(L.baseW * 0.28, L.deck0Y + 0.10 * S, L.baseD * 0.20);
        animGroup.add(crate, ropeCoil);
    } else {
        // Minimal localized ember brazier on lower deck so nightMode still glows cleanly
        const pot = makeMesh('deck_brazier_pot', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.22 * S, 0.18 * S], [0.18 * S, 0.22 * S], [0, 0.22 * S]], 12), matIron);
        pot.position.set(-L.baseW * 0.28, L.deck0Y + 0.10 * S, L.baseD * 0.22);
        const coal = makeMesh('deck_brazier_ember', makeRoundedBox(0.24 * S, 0.10 * S, 0.24 * S, 0.04 * S, 1, 2.4), matEmber, false);
        coal.position.set(-L.baseW * 0.28, L.deck0Y + 0.31 * S, L.baseD * 0.22);
        animGroup.add(pot, coal);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deck0Y + 0.10 * S, L.baseD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.topDeckY + 0.10 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.topDeckY + L.parapetH * 0.5, topHD + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_siege_tower_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(drawbridgeHost, { name: 'col_siege_drawbridge', type: 'box', parentNode: drawbridgeHost, layer: 'mechanism' });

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