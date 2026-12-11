// Asset: dungeon_lock_door | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: hinge_mechanism
// Features: 3-tier chiseled ashlar arch, recessed vestibule, hinged oak door, retractable deadbolt & 3 lock modes

export const meta = {
    id: 'dungeon_lock_door',
    name: 'Dungeon Lock Door',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'lockable_door', 'tiling_wall'],
    sceneTags: ['dungeon', 'door', 'lock', 'modular', 'arch', 'fantasy', 'vault'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_crypt', options: ['iron_crypt', 'gilded_vault', 'mossy_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        lockStyle: { type: 'select', group: 'structure', default: 'heavy_padlock', options: ['heavy_padlock', 'rune_seal', 'iron_bar'] },
        hasTorchSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Iron Crypt Padlock', values: { colorway: 'iron_crypt', accentColor: '', wallHeight: 3.0, lockStyle: 'heavy_padlock', hasTorchSconces: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Barred Cell Door', values: { colorway: 'iron_crypt', accentColor: '', wallHeight: 2.6, lockStyle: 'iron_bar', hasTorchSconces: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Gilded Rune Vault', values: { colorway: 'gilded_vault', accentColor: '', wallHeight: 3.4, lockStyle: 'rune_seal', hasTorchSconces: true, openAmount: 0.7, nightMode: false } },
        night_or_state: { label: 'Arcane Seal Night', values: { colorway: 'iron_crypt', accentColor: '#00E5FF', wallHeight: 3.0, lockStyle: 'rune_seal', hasTorchSconces: true, openAmount: 0.2, nightMode: true } },
        alt_silhouette: { label: 'Mossy Bastion Door', values: { colorway: 'mossy_bastion', accentColor: '#FF9E2C', wallHeight: 3.2, lockStyle: 'heavy_padlock', hasTorchSconces: false, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['dungeon_iron_key', 'dungeon_stone_wall', 'stylized_treasure_chest', 'dungeon_torch_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_crypt', 'gilded_vault', 'mossy_bastion'], 'iron_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const lockStyle = pick(options.lockStyle, ['heavy_padlock', 'rune_seal', 'iron_bar'], 'heavy_padlock');
    const hasTorchSconces = options.hasTorchSconces !== undefined ? Boolean(options.hasTorchSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, lockStyle, hasTorchSconces, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_crypt: { stone: '#68717E', trim: '#4A515E', wood: '#6E4726', iron: '#343B44', brass: '#D4A24C', recess: '#22262C', glow: '#FF9E2C' },
        gilded_vault: { stone: '#8B857C', trim: '#635D55', wood: '#5A3820', iron: '#3A3E46', brass: '#E2B456', recess: '#24211E', glow: '#00E5FF' },
        mossy_bastion: { stone: '#5F6E64', trim: '#434F47', wood: '#5A3F2B', iron: '#2F353C', brass: '#C49648', recess: '#1E2420', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_crypt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.42,
        corniceH: 0.22,
        doorW: 1.08,
        doorH: 2.02,
        sillH: 0.06,
        doorThick: 0.072,
        rRing: 0.056,
        rRivet: 0.015,
        rSeal: 0.135,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_dld_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_dld_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matWood = makeMat('mat_dld_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matIron = makeMat('mat_dld_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dld_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRecess = makeMat('mat_dld_recess', 'secondary_trim', {
        color: pal.recess, roughness: 0.90, metalness: 0.04
    });
    const matGlow = makeMat('mat_dld_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_dld_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#252B33';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.48, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.48, cy + Math.sin(a) * rad * 0.48);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.82, cy + Math.sin(a) * rad * 0.82);
            ctx.stroke();
        }
        ctx.fillStyle = '#14181D';
        ctx.beginPath();
        ctx.arc(cx, cy - rad * 0.08, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - rad * 0.06, cy - rad * 0.04, rad * 0.12, rad * 0.28);
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.20,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_crypt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dld_stone) matByName.mat_dld_stone.color.set(p.stone);
        if (matByName.mat_dld_trim) matByName.mat_dld_trim.color.set(p.trim);
        if (matByName.mat_dld_wood) matByName.mat_dld_wood.color.set(p.wood);
        if (matByName.mat_dld_iron) matByName.mat_dld_iron.color.set(p.iron);
        if (matByName.mat_dld_brass) matByName.mat_dld_brass.color.set(p.brass);
        if (matByName.mat_dld_glow) {
            matByName.mat_dld_glow.color.set(g);
            setDayEmissive(matByName.mat_dld_glow, g, 0.35);
            setNightEmissive(matByName.mat_dld_glow, g, 1.55);
        }
        if (matByName.mat_dld_rune_decal) {
            setDayEmissive(matByName.mat_dld_rune_decal, g, 0.35);
            setNightEmissive(matByName.mat_dld_rune_decal, g, 1.35);
        }
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierBodyH = L.wallH - L.corniceH - L.dadoH;
    const pierGeo = makeRoundedBox(sidePierW, pierBodyH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW, L.dadoH, L.wallD + 0.04, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.doorH + 0.12, L.wallD + 0.06, 0.014, 1, L.smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.09, L.wallD + 0.09, 0.012, 1, L.smooth));

    const pierNodes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(px, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, L.dadoH + pierBodyH * 0.5, 0);
        animGroup.add(pier);
        pierNodes[tag] = pier;

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.075), (L.doorH + 0.12) * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, capGeo, matTrim);
        cap.position.set(sgn * (L.doorW * 0.5 + 0.075), L.doorH + 0.12, 0);
        animGroup.add(cap);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelMesh = markNamedPart(makeMesh('wall_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.34, 0.16, L.wallD + 0.07, 0.014, 1, L.smooth)), matTrim));
    lintelMesh.position.set(0, L.doorH + 0.07, 0);
    animGroup.add(lintelMesh);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.13, 0.15], [0.13, 0.15], [0.085, -0.14], [-0.085, -0.14]], L.wallD + 0.10, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.doorH + 0.09, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.07, 0.036, 0.008, 1, L.smooth));
    const dentilXs = [-0.82, -0.50, -0.18, 0.18, 0.50, 0.82];
    for (let i = 0; i < dentilXs.length; i++) {
        for (const zSgn of [1, -1]) {
            const dentil = makeMesh(`wall_dentil_${i + 1}_${zSgn > 0 ? 'f' : 'b'}`, dentilGeo, matTrim);
            dentil.position.set(dentilXs[i], L.wallH - L.corniceH - 0.035, zSgn * (L.wallD * 0.5 + 0.014));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    const ashlarSpecs = [
        [-0.79, 0.92, 1], [0.78, 1.36, 1], [-0.77, 1.88, 1], [0.79, 2.24, 1],
        [-0.78, 1.14, -1], [0.77, 1.66, -1], [-0.79, 2.18, -1], [0.79, 0.78, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.024, 0.008, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn] = ashlarSpecs[i];
        if (ay > L.wallH - L.corniceH - 0.16) continue;
        const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(ax, ay, zSgn * (L.wallD * 0.5 + 0.006));
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const sillMesh = markNamedPart(makeMesh('door_threshold', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.008, L.sillH, L.wallD + 0.05, 0.010, 1, L.smooth)), matTrim));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    const vestibuleH = L.doorH - L.sillH;
    const vestibule = markNamedPart(makeMesh('gate_vestibule', makeRecessedPanel(L.doorW - 0.016, vestibuleH, 0.24, 0.055, 0.20, 0.010), matTrim));
    vestibule.position.set(0, L.sillH + vestibuleH * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const keeperBracket = makeMesh('lock_jamb_keeper', bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.14, 0.07, 0.008, 1, 2.6)), matIron);
    keeperBracket.position.set(L.doorW * 0.5 + 0.012, 1.02, L.wallD * 0.5 + 0.028);
    animGroup.add(keeperBracket);

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.036, L.sillH, L.wallD * 0.5 - 0.025], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.doorW - 0.072;
    const leafH = vestibuleH - 0.024;
    const doorLeaf = markNamedPart(makeMesh('gate_door_leaf', makeRoundedBox(leafW, leafH, L.doorThick, 0.014, 2, 2.5), matWood));
    doorLeaf.position.set(leafW * 0.5, leafH * 0.5, 0);
    doorOff.add(doorLeaf);

    const plankGeo = makeRoundedBox(0.020, leafH - 0.10, 0.012, 0.004, 1, 2.4);
    for (let i = 1; i <= 4; i++) {
        const px = (leafW / 5) * i;
        for (const zSgn of [1, -1]) {
            const seam = makeMesh(`door_plank_batten_${i}_${zSgn > 0 ? 'f' : 'b'}`, plankGeo, matRecess);
            seam.position.set(px, leafH * 0.5, zSgn * (L.doorThick * 0.5 + 0.002));
            doorOff.add(seam);
        }
    }
    plankGeo.dispose();

    const frameTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW + 0.012, 0.068, L.doorThick + 0.018, 0.010, 1, 2.6));
    for (const [ti, ty] of [[1, 0.05], [2, leafH - 0.05]]) {
        const rail = makeMesh(`door_iron_rail_${ti}`, frameTrimGeo, matIron);
        rail.position.set(leafW * 0.5, ty, 0);
        doorOff.add(rail);
    }
    frameTrimGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.88, 0.078, L.doorThick + 0.022, 0.009, 1, 2.7));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const hingeBarrelGeo = makeLatheProfile([[0, -0.075], [0.028, -0.075], [0.028, 0.075], [0, 0.075]], 10);
    for (const [bi, by] of [[1, 0.38], [2, 1.48]]) {
        const strap = makeMesh(`gate_iron_strap_${bi}`, strapGeo, matIron);
        strap.position.set(leafW * 0.45, by, 0);
        doorOff.add(strap);

        const barrel = makeMesh(`door_hinge_barrel_${bi}`, hingeBarrelGeo, matIron);
        barrel.position.set(-0.008, by, L.doorThick * 0.5 + 0.016);
        doorOff.add(barrel);

        for (let ri = 0; ri < 4; ri++) {
            const rx = 0.12 + ri * (leafW * 0.22);
            for (const zSgn of [1, -1]) {
                const rivet = makeMesh(`door_rivet_${bi}_${ri + 1}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                rivet.position.set(rx, by, zSgn * (L.doorThick * 0.5 + 0.014));
                doorOff.add(rivet);
            }
        }
    }
    strapGeo.dispose();
    hingeBarrelGeo.dispose();

    const peepY = leafH * 0.72;
    const peepFrame = markNamedPart(makeMesh('door_peep_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.24, L.doorThick + 0.028, 0.012, 1, 2.6)), matIron));
    peepFrame.position.set(leafW * 0.5, peepY, 0);
    doorOff.add(peepFrame);

    const peepBack = makeMesh('door_peep_recess', makeRoundedBox(0.24, 0.16, L.doorThick + 0.032, 0.006, 1, 2.4), matRecess);
    peepBack.position.set(leafW * 0.5, peepY, 0);
    doorOff.add(peepBack);

    const peepBarGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.19, 8);
    for (const [gi, gx] of [[1, -0.07], [2, 0], [3, 0.07]]) {
        const bar = makeMesh(`door_peep_bar_${gi}`, peepBarGeo, matIron);
        bar.position.set(leafW * 0.5 + gx, peepY, L.doorThick * 0.5 + 0.018);
        doorOff.add(bar);
    }
    peepBarGeo.dispose();

    const lockY = 0.96;
    const lockPlate = markNamedPart(makeMesh('door_lock_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.30, 0.030, 0.012, 1, 2.6)), matIron));
    lockPlate.position.set(leafW * 0.80, lockY, L.doorThick * 0.5 + 0.014);
    doorOff.add(lockPlate);

    const keyholeTrim = makeMesh('door_keyhole_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.11, 0.018, 0.008, 1, 2.5)), matBrass);
    keyholeTrim.position.set(leafW * 0.80, lockY - 0.03, L.doorThick * 0.5 + 0.028);
    doorOff.add(keyholeTrim);

    const keyholeSlot = makeMesh('door_keyhole_slot', makeRoundedBox(0.022, 0.056, 0.012, 0.004, 1, 2.4), matRecess);
    keyholeSlot.position.set(leafW * 0.80, lockY - 0.03, L.doorThick * 0.5 + 0.036);
    doorOff.add(keyholeSlot);

    const ringMount = makeMesh('door_ring_boss', new THREE.CylinderGeometry(0.026, 0.032, 0.028, 10), matBrass);
    ringMount.rotation.x = Math.PI * 0.5;
    ringMount.position.set(leafW * 0.80, lockY + 0.08, L.doorThick * 0.5 + 0.030);
    doorOff.add(ringMount);

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.013, 8, 16);
    const doorRing = markNamedPart(makeMesh('door_handle_ring', ringGeo, matBrass));
    doorRing.position.set(leafW * 0.80, lockY + 0.04, L.doorThick * 0.5 + 0.046);
    doorRing.rotation.x = 0.22;
    doorOff.add(doorRing);
    ringGeo.dispose();

    const backLatch = makeMesh('door_back_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.06, 0.032, 0.008, 1, 2.6)), matIron);
    backLatch.position.set(leafW * 0.80, lockY, -(L.doorThick * 0.5 + 0.018));
    doorOff.add(backLatch);

    const boltPivot = markNamedPart(mountPivotAtLocal('lock_bolt_pivot', doorOff, [leafW * 0.88, lockY, L.doorThick * 0.5 + 0.038], {
        role: 'lock_bolt', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        slideAxis: [1, 0, 0], limitsMeters: { x: [-0.11, 0] }, defaultOpenRatio: openAmount
    }));
    const boltSlide = -openAmount * 0.095;
    const boltOff = makeOffsetGroup(boltPivot, 'lock_bolt_offset', { rot: [0, 0, 0], pos: [boltSlide, 0, 0] });
    const boltBar = markNamedPart(makeMesh('lock_deadbolt_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.044, 0.032, 0.008, 1, 2.7)), matBrass));
    boltBar.position.set(0.04, 0, 0);
    boltOff.add(boltBar);

    const boltKnob = makeMesh('lock_bolt_knob', new THREE.SphereGeometry(0.024, 10, 8), matBrass);
    boltKnob.position.set(-0.06, 0, 0.024);
    boltOff.add(boltKnob);

    if (lockStyle === 'heavy_padlock') {
        const padlockBody = markNamedPart(makeMesh('padlock_body', bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.165, 0.056, 0.018, 2, 2.4)), matIron));
        padlockBody.position.set(leafW * 0.88, lockY - 0.14, L.doorThick * 0.5 + 0.062);
        doorOff.add(padlockBody);

        const padlockBand = makeMesh('padlock_brass_band', bakeConvexEdgeHighlight(makeRoundedBox(0.154, 0.046, 0.062, 0.009, 1, 2.6)), matBrass);
        padlockBand.position.set(leafW * 0.88, lockY - 0.14, L.doorThick * 0.5 + 0.062);
        doorOff.add(padlockBand);

        const padlockKey = makeMesh('padlock_keyhole', makeRoundedBox(0.020, 0.048, 0.012, 0.004, 1, 2.4), matRecess);
        padlockKey.position.set(leafW * 0.88, lockY - 0.15, L.doorThick * 0.5 + 0.092);
        doorOff.add(padlockKey);

        const shackleGeo = new THREE.TorusGeometry(0.048, 0.014, 8, 16, Math.PI);
        const padlockShackle = makeMesh('padlock_shackle', shackleGeo, matBrass);
        padlockShackle.position.set(leafW * 0.88, lockY - 0.055, L.doorThick * 0.5 + 0.062);
        doorOff.add(padlockShackle);
        shackleGeo.dispose();
    } else if (lockStyle === 'rune_seal') {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', doorOff, [leafW * 0.5, lockY + 0.02, L.doorThick * 0.5 + 0.026], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-180, 180] }
        }));
        const sealPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            sealPts.push([Math.cos(ang) * L.rSeal, Math.sin(ang) * L.rSeal]);
        }
        const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sealPts, 0.036, 0.008, { axis: 'z' }));
        const sealDisc = markNamedPart(makeMesh('rune_lock_seal', sealGeo, matBrass));
        corePivot.add(sealDisc);
        sealGeo.dispose();

        mountSurfaceDecal('rune_seal_decal', sealDisc, matRuneDecal, [L.rSeal * 1.68, L.rSeal * 1.68], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: corePivot
        });

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.072, 0.044, 0.008, 1, 2.6));
        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
            const clampMesh = makeMesh(`rune_seal_clamp_${ci + 1}`, clampGeo, matIron);
            clampMesh.position.set(Math.cos(ang) * (L.rSeal + 0.008), Math.sin(ang) * (L.rSeal + 0.008), 0);
            clampMesh.rotation.z = ang;
            corePivot.add(clampMesh);
        }
        clampGeo.dispose();

        const coreGem = makeMesh('rune_seal_gem', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matGlow, false);
        coreGem.position.set(0, 0, 0.028);
        corePivot.add(coreGem);
    } else if (lockStyle === 'iron_bar') {
        const crossBar = markNamedPart(makeMesh('door_iron_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.94, 0.088, 0.044, 0.010, 1, 2.6)), matIron));
        crossBar.position.set(leafW * 0.48, lockY, L.doorThick * 0.5 + 0.048);
        doorOff.add(crossBar);

        const barClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.15, 0.068, 0.010, 1, 2.6));
        for (const [ci, cx] of [[1, 0.16], [2, leafW * 0.78]]) {
            const holder = makeMesh(`door_crossbar_clamp_${ci}`, barClampGeo, matBrass);
            holder.position.set(cx, lockY, L.doorThick * 0.5 + 0.042);
            doorOff.add(holder);
        }
        barClampGeo.dispose();
    }
    rivetGeo.dispose();

    if (hasTorchSconces) {
        const cupGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.056, 0.11], [0.064, 0.13], [0, 0.13]], 10);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;
            const sy = 1.68;
            const sz = L.wallD * 0.5 + 0.015;

            const wallPlate = makeMesh(`sconce_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.22, 0.026, 0.008, 1, 2.6)), matIron);
            wallPlate.position.set(sx, sy, sz);
            const arm = makeMesh(`sconce_arm_${tag}`, makeRoundedBox(0.036, 0.036, 0.12, 0.006, 1, 2.5), matIron);
            arm.position.set(sx, sy - 0.02, sz + 0.06);
            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, sy - 0.03, sz + 0.11);
            const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(sx, sy + 0.14, sz + 0.11);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(wallPlate, arm, cup, flame);
        }
        cupGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('lock_key_slot', doorOff, [leafW * 0.80, lockY - 0.03, L.doorThick * 0.5 + 0.045], [0, 0, 0], { accepts: ['pickup', 'tool'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.36, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierNodes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeaf, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}