// Asset: rebar_concrete_club | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi post-apocalyptic rebar & fractured concrete melee club
// 5-layer hero anatomy: taped grip, ribbed rebar spine, chipped concrete monolith, steel straps & hazard strobe core

export const meta = {
    id: 'rebar_concrete_club',
    name: 'Rebar Concrete Club',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'blunt_impact', 'energy_core'],
    sceneTags: ['weapon', 'club', 'rebar', 'concrete', 'post_apocalyptic', 'improvised', 'melee', 'dwarf_veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clubLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.74, max: 1.12, step: 0.08 },
        headBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.26, step: 0.08 },
        hasHazardCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Wasteland Rebar Breaker', values: { rarity: 'epic', accentColor: '', clubLength: 0.92, headBulk: 1.0, hasHazardCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scrap Concrete Cudgel', values: { rarity: 'rare', accentColor: '', clubLength: 0.74, headBulk: 0.78, hasHazardCage: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Highway Pylon Maul', values: { rarity: 'legendary', accentColor: '', clubLength: 1.12, headBulk: 1.26, hasHazardCage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hazard Strobe Crusher', values: { rarity: 'epic', accentColor: '#FF9E2C', clubLength: 0.96, headBulk: 1.04, hasHazardCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Demolition Block', values: { rarity: 'legendary', accentColor: '#00E5FF', clubLength: 0.82, headBulk: 1.22, hasHazardCage: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['scrap_pipe_wrench', 'barbed_baseball_bat', 'wasteland_road_shield', 'salvaged_tool_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clubLength = clamp(options.clubLength, 0.74, 1.12, 0.92);
    const headBulk = clamp(options.headBulk, 0.78, 1.26, 1.0);
    const hasHazardCage = options.hasHazardCage !== undefined ? Boolean(options.hasHazardCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, clubLength, headBulk, hasHazardCage, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { concrete: '#8E949C', concreteDark: '#646A73', rebar: '#4E443E', steel: '#A8B4C0', grip: '#4D3829', rag: '#B55239', glow: '#2F81F7', caution: '#E2B73B' },
        epic: { concrete: '#878D96', concreteDark: '#5C626C', rebar: '#424750', steel: '#B8C4D0', grip: '#5A3A22', rag: '#D97A2B', glow: '#FF9E2C', caution: '#F2B830' },
        legendary: { concrete: '#7D8490', concreteDark: '#525864', rebar: '#3A414A', steel: '#D4A24C', grip: '#3F2A1E', rag: '#C93B4B', glow: '#FF6B2C', caution: '#FFB830' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headLenVal = clamp(clubLength * 0.56, 0.40, 0.64, 0.52) * S;
    const neckLenVal = clamp(clubLength * 0.30, 0.20, 0.36, 0.28) * S;
    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.026 * S,
        guardW: 0.165 * S,
        guardThickX: 0.068 * S,
        neckLen: neckLenVal,
        rRebarMain: 0.019 * S,
        rRebarSide: 0.011 * S,
        headLen: headLenVal,
        headBotW: 0.145 * headBulk * S,
        headTopW: 0.215 * headBulk * S,
        headThickX: 0.165 * headBulk * S,
        rBolt: 0.011 * S
    });

    const matConcrete = makeMat('mat_club_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcreteDark = makeMat('mat_club_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matRebar = makeMat('mat_club_rebar', 'metal_hardware', {
        color: pal.rebar, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matSteel = makeMat('mat_club_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_club_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matRag = makeMat('mat_club_rag', 'cloth_accent', {
        color: pal.rag, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBeacon = makeMat('mat_club_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_club_concrete) matByName.mat_club_concrete.color.set(p.concrete);
        if (matByName.mat_club_concrete_dark) matByName.mat_club_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_club_rebar) matByName.mat_club_rebar.color.set(p.rebar);
        if (matByName.mat_club_steel) matByName.mat_club_steel.color.set(p.steel);
        if (matByName.mat_club_grip) matByName.mat_club_grip.color.set(p.grip);
        if (matByName.mat_club_rag) matByName.mat_club_rag.color.set(p.rag);
        if (matByName.mat_club_beacon) {
            matByName.mat_club_beacon.color.set(g);
            setDayEmissive(matByName.mat_club_beacon, g, 0.35);
            setNightEmissive(matByName.mat_club_beacon, g, 1.50);
        }
    });

    // Layer 1: Ergonomic spiral-taped grip & welded scrap flange guard
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matRebar, gem: matSteel }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.020 * S;
    const hwGuard = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hwGuard, -0.016 * S], [-hwGuard * 0.82, 0.022 * S], [-hwGuard * 0.25, 0.032 * S],
        [hwGuard * 0.28, 0.028 * S], [hwGuard * 0.92, 0.036 * S], [hwGuard, -0.010 * S],
        [hwGuard * 0.55, -0.026 * S], [-hwGuard * 0.52, -0.024 * S]
    ], L.guardThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('club_scrap_guard', guardGeo, matSteel));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    // Asymmetric bent rebar knuckle bow on +Z front side
    const knucklePts = [
        [0, guardY + 0.005 * S, hwGuard * 0.72],
        [0.010 * S, guardY - 0.065 * S, hwGuard * 0.88],
        [0.006 * S, gripRes.pommelBottomY + 0.055 * S, hwGuard * 0.68],
        [0, gripRes.pommelBottomY + 0.035 * S, L.rGrip * 0.65]
    ];
    const knuckleGeo = makeTaperedTube(knucklePts, [0.009 * S, 0.010 * S, 0.010 * S, 0.009 * S], 14, 8);
    animGroup.add(markNamedPart(makeMesh('club_knuckle_rebar', knuckleGeo, matRebar)));
    knuckleGeo.dispose();

    // Layer 2: Ribbed multi-strand rebar spine & hose clamps
    const headBaseY = guardY + L.neckLen;
    const headTopY = headBaseY + L.headLen;
    const shaftEmbedTop = headBaseY + 0.10 * S;
    const ribPairs = [[0, guardY - 0.015 * S], [L.rRebarMain * 1.15, guardY - 0.015 * S]];
    const ribSteps = 9;
    for (let i = 0; i <= ribSteps; i++) {
        const t = i / ribSteps;
        const yPos = guardY + t * (shaftEmbedTop - guardY);
        const rBase = L.rRebarMain * (1.0 + 0.10 * t);
        ribPairs.push([rBase, yPos]);
        if (i < ribSteps) {
            const yMid = yPos + (shaftEmbedTop - guardY) / (ribSteps * 2);
            ribPairs.push([rBase * 1.24, yMid - 0.004 * S]);
            ribPairs.push([rBase * 1.24, yMid + 0.004 * S]);
        }
    }
    ribPairs.push([0, shaftEmbedTop]);
    const mainShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(ribPairs, 10), 0.12);
    animGroup.add(markNamedPart(makeMesh('club_rebar_spine', mainShaftGeo, matRebar)));
    mainShaftGeo.dispose();

    for (const sz of [-1, 1]) {
        const sideRodPts = [
            [sz * 0.010 * S, guardY - 0.005 * S, sz * (L.rRebarMain * 1.35)],
            [sz * 0.016 * S, guardY + L.neckLen * 0.48, sz * (L.rRebarMain * 2.15)],
            [sz * 0.012 * S, headBaseY + 0.08 * S, sz * (L.headBotW * 0.28)]
        ];
        const sideRodGeo = makeTaperedTube(sideRodPts, [L.rRebarSide, L.rRebarSide * 1.05, L.rRebarSide], 12, 8);
        animGroup.add(makeMesh(`club_rebar_flank_${sz > 0 ? 'f' : 'b'}`, sideRodGeo, matRebar));
        sideRodGeo.dispose();
    }

    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    for (let ci = 0; ci < 2; ci++) {
        const clampY = guardY + L.neckLen * (ci === 0 ? 0.34 : 0.72);
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.030 * S, 0.098 * S, 0.008 * S, 2, 2.4));
        const clampMesh = makeMesh(`club_neck_clamp_${ci + 1}`, clampGeo, matSteel);
        clampMesh.position.set(0, clampY, 0);
        animGroup.add(clampMesh);
        clampGeo.dispose();
        for (const sx of [-1, 1]) {
            const bMesh = makeMesh(`club_clamp_bolt_${ci}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matRebar);
            bMesh.position.set(sx * 0.036 * S, clampY, 0);
            animGroup.add(bMesh);
        }
    }

    // Layer 3: Chunky fractured concrete monolith head + spalled chunks + recessed pockets
    const hb = L.headBotW * 0.5;
    const ht = L.headTopW * 0.5;
    const hLen = L.headLen;
    const headProfile = [
        [-hb * 0.92, 0],
        [-ht * 0.96, hLen * 0.42],
        [-ht * 1.04, hLen * 0.84],
        [-ht * 0.68, hLen * 1.02],
        [ht * 0.14, hLen * 0.97],
        [ht * 0.86, hLen * 1.04],
        [ht * 1.06, hLen * 0.78],
        [ht * 0.94, hLen * 0.34],
        [hb * 0.95, 0.012 * S]
    ];
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headProfile, L.headThickX, 0.016 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.12);
    const clubHeadMesh = markNamedPart(makeMesh('club_concrete_monolith', headGeo, matConcrete));
    clubHeadMesh.position.set(0, headBaseY, 0);
    animGroup.add(clubHeadMesh);
    headGeo.dispose();

    // Sculpted spalled concrete fracture shoulders & top aggregate slabs (stepped >= 12mm, zero coplanar faces)
    const chunkDefs = [
        { name: 'club_chunk_front_top', pos: [0.018 * S, headBaseY + hLen * 0.76, ht * 0.56], size: [L.headThickX * 0.62, hLen * 0.30, ht * 0.72], rot: [0.06, 0.04, -0.05] },
        { name: 'club_chunk_rear_low', pos: [-0.016 * S, headBaseY + hLen * 0.30, -ht * 0.48], size: [L.headThickX * 0.68, hLen * 0.32, ht * 0.66], rot: [-0.05, -0.04, 0.04] },
        { name: 'club_chunk_crown_l', pos: [L.headThickX * 0.24, headTopY - 0.018 * S, -ht * 0.18], size: [L.headThickX * 0.56, 0.072 * S, ht * 0.88], rot: [0.04, 0.03, -0.06] }
    ];
    for (const cd of chunkDefs) {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(cd.size[0], cd.size[1], cd.size[2], 0.014 * S, 2, 2.2)), 0.10);
        const cMesh = makeMesh(cd.name, cGeo, matConcreteDark);
        cMesh.position.set(cd.pos[0], cd.pos[1], cd.pos[2]);
        cMesh.rotation.set(cd.rot[0] + (rand() - 0.5) * 0.03, cd.rot[1], cd.rot[2]);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    // Recessed formwork side pockets on +X and -X faces
    for (const sx of [-1, 1]) {
        const pocketW = 0.034 * S;
        const pocketH = hLen * 0.42;
        const pocketD = L.headTopW * 0.52;
        const pocketGeo = makeRecessedPanel(pocketW, pocketH, pocketD, 0.016 * S, 0.018 * S, 0.005 * S, {
            upAxis: sx > 0 ? '+x' : '-x', omitBack: false
        });
        const pocketMesh = makeMesh(`club_side_pocket_${sx > 0 ? 'l' : 'r'}`, pocketGeo, matConcreteDark);
        pocketMesh.position.set(sx * (L.headThickX * 0.5 + 0.008 * S), headBaseY + hLen * 0.52, 0);
        animGroup.add(pocketMesh);
        pocketGeo.dispose();
    }

    // Layer 4: Exposed top rebar stubs, cinched steel strapping bands & 512px hazard decals
    const topStubConfigs = [
        { pts: [[0.025 * S, headTopY - 0.04 * S, 0.028 * S], [0.034 * S, headTopY + 0.055 * S, 0.048 * S], [0.048 * S, headTopY + 0.115 * S, 0.035 * S]], r: 0.012 * S },
        { pts: [[-0.028 * S, headTopY - 0.04 * S, -0.024 * S], [-0.038 * S, headTopY + 0.068 * S, -0.044 * S], [-0.026 * S, headTopY + 0.135 * S, -0.062 * S]], r: 0.013 * S },
        { pts: [[0.004 * S, headTopY - 0.04 * S, -0.055 * S], [0.014 * S, headTopY + 0.042 * S, -0.072 * S], [0.022 * S, headTopY + 0.088 * S, -0.095 * S]], r: 0.010 * S }
    ];
    for (let si = 0; si < topStubConfigs.length; si++) {
        const sc = topStubConfigs[si];
        const stubGeo = makeTaperedTube(sc.pts, [sc.r, sc.r * 0.96, sc.r * 0.85], 10, 8);
        animGroup.add(makeMesh(`club_top_rebar_stub_${si + 1}`, stubGeo, matRebar));
        stubGeo.dispose();
        const tipCapGeo = new THREE.SphereGeometry(sc.r * 0.92, 6, 6);
        const lastP = sc.pts[sc.pts.length - 1];
        const tipCap = makeMesh(`club_top_rebar_tip_${si + 1}`, tipCapGeo, matSteel);
        tipCap.position.set(lastP[0], lastP[1], lastP[2]);
        animGroup.add(tipCap);
        tipCapGeo.dispose();
    }

    // Two heavy riveted steel strapping collars cinching the concrete block
    const bandFracs = [0.22, 0.66];
    for (let bi = 0; bi < bandFracs.length; bi++) {
        const frac = bandFracs[bi];
        const bandY = headBaseY + hLen * frac;
        const spanZ = (L.headBotW + (L.headTopW - L.headBotW) * frac) + 0.034 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX + 0.032 * S, 0.038 * S, spanZ, 0.008 * S, 2, 2.4));
        const bandMesh = markNamedPart(makeMesh(`club_steel_strap_${bi + 1}`, bandGeo, matSteel));
        bandMesh.position.set(0, bandY, 0);
        animGroup.add(bandMesh);
        bandGeo.dispose();
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`club_strap_bolt_${bi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matRebar);
                riv.position.set(sx * (L.headThickX * 0.5 + 0.020 * S), bandY, sz * (spanZ * 0.34));
                animGroup.add(riv);
            }
        }
    }

    // 512px Caution Stencil Decal on front (+Z) and inspection stamp on rear (-Z)
    const hazardDecalMat = makeCanvasDecal('mat_club_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.caution;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#23272E';
        for (let x = -h; x < w + h; x += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 32, 0);
            ctx2d.lineTo(x - h + 32, h);
            ctx2d.lineTo(x - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E2229';
        ctx2d.fillRect(46, h * 0.28, w - 92, h * 0.44);
        ctx2d.strokeStyle = pal.caution;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(54, h * 0.30, w - 108, h * 0.40);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HVY-04', w * 0.5, h * 0.51, w - 130);
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.12 });
    mountSurfaceDecal('club_front_hazard_stencil', clubHeadMesh, hazardDecalMat, [L.headThickX * 0.72, 0.088 * S], {
        face: '+z', surfaceOffset: 0.005 * S, offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: animGroup
    });

    const rearStampMat = makeCanvasDecal('mat_club_rear_stamp', (ctx2d, w, h) => {
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRADE 60', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = pal.caution;
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.fillText('REBAR', w * 0.5, h * 0.68, w - 56);
    }, { width: 256, height: 256, roughness: 0.74, metalness: 0.05 });
    mountSurfaceDecal('club_rear_grade_stamp', clubHeadMesh, rearStampMat, [L.headThickX * 0.58, 0.095 * S], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.04 * S], conformToSurface: 'auto', parent: animGroup
    });

    // Layer 5: Salvaged hazard strobe core (core_pivot) + optional rebar impact cage & skinned wrist rag lanyard
    const coreY = headBaseY + hLen * 0.84;
    const coreZ = ht * 0.96 + 0.012 * S;
    const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, 0.036 * S, 0.010 * S, 2, 2.4));
    const beaconHousing = markNamedPart(makeMesh('club_beacon_housing', beaconHousingGeo, matRebar));
    beaconHousing.position.set(0, coreY, coreZ - 0.010 * S);
    animGroup.add(beaconHousing);
    beaconHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('club_hazard_strobe_core', beaconLensGeo, matBeacon, false));
    beaconLensGeo.dispose();

    if (hasHazardCage) {
        // Welded rebar impact guard hoops on +Z and -Z faces
        for (const sz of [-1, 1]) {
            const hoopZ = sz * (ht * 1.12 + 0.022 * S);
            const hoopPts = [
                [-L.headThickX * 0.44, headBaseY + hLen * 0.22, sz * (L.headBotW * 0.46)],
                [-L.headThickX * 0.48, headBaseY + hLen * 0.54, hoopZ],
                [0, headBaseY + hLen * 0.72, hoopZ + sz * 0.016 * S],
                [L.headThickX * 0.48, headBaseY + hLen * 0.54, hoopZ],
                [L.headThickX * 0.44, headBaseY + hLen * 0.22, sz * (L.headBotW * 0.46)]
            ];
            const hoopGeo = makeTaperedTube(hoopPts, 0.010 * S, 16, 8);
            animGroup.add(markNamedPart(makeMesh(`club_rebar_cage_${sz > 0 ? 'f' : 'b'}`, hoopGeo, matRebar)));
            hoopGeo.dispose();
        }

        // Angled side rebar impact spikes on +X and -X
        for (const sx of [-1, 1]) {
            const spikePts = [
                [sx * (L.headThickX * 0.36), headBaseY + hLen * 0.66, 0.020 * S],
                [sx * (L.headThickX * 0.68), headBaseY + hLen * 0.74, 0.032 * S],
                [sx * (L.headThickX * 0.86), headBaseY + hLen * 0.80, 0.040 * S]
            ];
            const spikeGeo = makeTaperedTube(spikePts, [0.012 * S, 0.010 * S, 0.005 * S], 8, 8);
            animGroup.add(makeMesh(`club_side_spike_${sx > 0 ? 'l' : 'r'}`, spikeGeo, matSteel));
            spikeGeo.dispose();
        }

        // Welded pommel shackle + skinned cloth rag lanyard (<= 0.15 m)
        const rRing = 0.022 * S;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('club_pommel_shackle', ringGeo, matSteel);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const ragRig = makeSkinnedTube('club_pommel_lanyard', [
            [0, 0, 0],
            [0.010 * S, -0.068 * S, -0.012 * S],
            [0.016 * S, -0.142 * S, -0.018 * S]
        ], [0.015 * S, 0.024 * S, 0.010 * S], matRag, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of ragRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    boltGeo.dispose();

    const tipY = headTopY + 0.135 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });

    addAutoCollider(animGroup, { name: 'col_club_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(clubHeadMesh, { name: 'col_club_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}