// Asset: tactical_utility_belt | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Stylized tactical utility belt with cobra buckle, hinged mag pouch, sliding telemetry rig, holster & lumbar IFAK.
// Rig: hinge_mechanism | Pivot: attach-point (locked) | Host-envelope-aware waist clearance.

export const meta = {
    id: 'tactical_utility_belt',
    name: 'Tactical Utility Belt',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_waist', 'openable_pouch', 'sliding_cartridge', 'holster_mount'],
    sceneTags: ['belt', 'tactical', 'wearable', 'military', 'scifi', 'utility'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'stealth_ops', 'desert_coyote', 'cyber_cobalt'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        pouchTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasHolster: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Field Rig', values: { colorway: 'ranger_olive', fitClearance: 1.0, pouchTier: 2, hasHolster: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Light Belt', values: { colorway: 'stealth_ops', fitClearance: 0.9, pouchTier: 1, hasHolster: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Coyote Loadout', values: { colorway: 'desert_coyote', fitClearance: 1.2, pouchTier: 3, hasHolster: true, openAmount: 0.4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Telemetry', values: { colorway: 'cyber_cobalt', fitClearance: 1.05, pouchTier: 2, hasHolster: true, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Urban Breacher Rig', values: { colorway: 'stealth_ops', fitClearance: 1.0, pouchTier: 3, hasHolster: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_nvg_goggles', 'tactical_field_backpack', 'tactical_combat_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, lodSeg, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'stealth_ops', 'desert_coyote', 'cyber_cobalt'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.85, 1.25, 1.0);
    const pouchTier = clampInt(options.pouchTier, 1, 3, 2);
    const hasHolster = options.hasHolster !== undefined ? Boolean(options.hasHolster) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, pouchTier, hasHolster, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { webbing: '#3F5A45', liner: '#2E343B', leather: '#5A3E28', metal: '#47505A', brass: '#D4A24C', glow: '#38F29A' },
        stealth_ops: { webbing: '#343A42', liner: '#23272D', leather: '#3B3430', metal: '#58626E', brass: '#C49A4A', glow: '#FF5252' },
        desert_coyote: { webbing: '#A8895E', liner: '#4B4135', leather: '#6E4B2E', metal: '#4C4A46', brass: '#D8A648', glow: '#FF9E2C' },
        cyber_cobalt: { webbing: '#2E4C7D', liner: '#242A36', leather: '#374254', metal: '#9AA8B8', brass: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const rxRaw = Number.isFinite(clr.torsoHalfW) ? clr.torsoHalfW : 0.215;
    const rzRaw = Number.isFinite(clr.torsoDepth) ? (clr.torsoDepth > 0.24 ? clr.torsoDepth * 0.52 : clr.torsoDepth) : 0.165;

    const L = strictLayout({
        S,
        beltRx: clamp(rxRaw * fitClearance, 0.185, 0.295, 0.22) * S,
        beltRz: clamp(rzRaw * fitClearance, 0.145, 0.235, 0.172) * S,
        beltH: 0.086 * S,
        beltThick: 0.022 * S,
        linerH: 0.106 * S,
        linerThick: 0.016 * S,
        pouchW: 0.108 * S,
        pouchH: 0.128 * S,
        pouchD: 0.056 * S,
        commsW: 0.088 * S,
        commsH: 0.118 * S,
        commsD: 0.048 * S,
        ifakW: 0.185 * S,
        ifakH: 0.108 * S,
        ifakD: 0.068 * S,
        rCanister: 0.024 * S,
        canisterH: 0.108 * S,
        slideMax: 0.072 * S,
        pouchTier,
        hasHolster
    });

    const matWebbing = makeMat('mat_belt_webbing', 'primary_surface', {
        color: pal.webbing, roughness: 0.82, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matLiner = makeMat('mat_liner_pad', 'secondary_trim', {
        color: pal.liner, roughness: 0.56, metalness: 0.06, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_pouch_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_buckle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.45, depthWrite: false
    });
    const matGlow = makeMat('mat_tactical_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matDecalBuckle = makeCanvasDecal('mat_decal_buckle', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A31';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.74, h * 0.48);
        ctx.lineTo(w * 0.64, h * 0.48);
        ctx.lineTo(w * 0.5, h * 0.34);
        ctx.lineTo(w * 0.36, h * 0.48);
        ctx.lineTo(w * 0.26, h * 0.48);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPS-07', w * 0.5, h * 0.72, w - 48);
    }, { size: 256, roughness: 0.45, metalness: 0.2 });

    const matDecalComms = makeCanvasDecal('mat_decal_comms', (ctx, w, h) => {
        ctx.fillStyle = '#111A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.44);
        ctx.lineTo(w * 0.66, h * 0.30);
        ctx.stroke();
        ctx.fillStyle = '#38F29A';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(36 + i * 48, h * 0.76, 36, 22);
        }
        ctx.fillStyle = '#E6F9FF';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('SYNC 98%', 28, 44, w - 56);
    }, {
        size: 256, roughness: 0.18, metalness: 0.08, transparent: false,
        emissive: pal.glow, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matDecalIfak = makeCanvasDecal('mat_decal_ifak', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3036';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D9434E';
        ctx.fillRect(w * 0.24, h * 0.30, w * 0.18, h * 0.40);
        ctx.fillRect(w * 0.16, h * 0.41, w * 0.34, h * 0.18);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('IFAK', w * 0.54, h * 0.50, w * 0.38);
    }, { size: 256, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_belt_webbing) matByName.mat_belt_webbing.color.set(p.webbing);
        if (matByName.mat_liner_pad) matByName.mat_liner_pad.color.set(p.liner);
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
        if (matByName.mat_buckle_metal) matByName.mat_buckle_metal.color.set(p.metal);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_tactical_glow) {
            matByName.mat_tactical_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_tactical_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_tactical_glow, p.glow, 1.45);
        }
        if (matByName.mat_decal_comms) {
            setDayEmissive(matByName.mat_decal_comms, p.glow, 0.18);
            setNightEmissive(matByName.mat_decal_comms, p.glow, 0.95);
        }
    });

    const evalBeltFrame = (angRad, radialOffset = 0, yOffset = 0) => {
        const sx = Math.sin(angRad);
        const cz = Math.cos(angRad);
        const nx = L.beltRz * sx;
        const nz = L.beltRx * cz;
        const nLen = Math.hypot(nx, nz) || 1;
        const ux = nx / nLen;
        const uz = nz / nLen;
        return {
            pos: [L.beltRx * sx + ux * radialOffset, yOffset, L.beltRz * cz + uz * radialOffset],
            rotY: Math.atan2(ux, uz)
        };
    };

    const beltRoot = markNamedPart(makeGroup('belt_body_group'));
    animGroup.add(beltRoot);

    const ringCount = lodSeg(24, 16);
    const outerPath = [];
    const innerPath = [];
    for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        const fOut = evalBeltFrame(a, 0, 0);
        const fIn = evalBeltFrame(a, -(L.beltThick * 0.42 + L.linerThick * 0.45), 0);
        outerPath.push(fOut.pos);
        innerPath.push(fIn.pos);
    }

    const chamferRect = [
        [-0.5, -0.34], [-0.36, -0.5], [0.36, -0.5], [0.5, -0.34],
        [0.5, 0.34], [0.36, 0.5], [-0.36, 0.5], [-0.5, 0.34]
    ];

    const beltGeo = makeLoftSurface(outerPath, [
        { t: 0, profile: chamferRect, scaleX: L.beltH, scaleY: L.beltThick },
        { t: 1, profile: chamferRect, scaleX: L.beltH, scaleY: L.beltThick }
    ], { tubularSeg: lodSeg(32, 20), radialSeg: 8, closed: true, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
    beltRoot.add(markNamedPart(makeMesh('belt_webbing_ring', beltGeo, matWebbing)));

    const linerGeo = makeLoftSurface(innerPath, [
        { t: 0, profile: chamferRect, scaleX: L.linerH, scaleY: L.linerThick },
        { t: 1, profile: chamferRect, scaleX: L.linerH, scaleY: L.linerThick }
    ], { tubularSeg: lodSeg(28, 18), radialSeg: 8, closed: true, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
    beltRoot.add(markNamedPart(makeMesh('belt_padded_liner', linerGeo, matLiner)));

    const molleCount = 12;
    for (let i = 0; i < molleCount; i++) {
        const a = ((i + 0.5) / molleCount) * Math.PI * 2;
        const f = evalBeltFrame(a, L.beltThick * 0.44, 0);
        const loop = makeMesh(`belt_molle_loop_${i + 1}`, makeRoundedBox(0.018 * S, L.beltH * 1.12, 0.016 * S, 0.004 * S, 2, 2.3), matLiner);
        loop.position.set(f.pos[0], f.pos[1], f.pos[2]);
        loop.rotation.y = f.rotY;
        beltRoot.add(loop);
    }

    // ---- Front Cobra Quick-Release Buckle (+Z) ----
    const buckleFrame = evalBeltFrame(0, L.beltThick * 0.45, 0);
    const buckleGroup = markNamedPart(makeGroup('cobra_buckle_group'));
    buckleGroup.position.set(buckleFrame.pos[0], buckleFrame.pos[1], buckleFrame.pos[2]);
    buckleGroup.rotation.y = buckleFrame.rotY;
    beltRoot.add(buckleGroup);

    const buckleBase = makeMesh('buckle_frame_base', makeRecessedPanel(0.118 * S, L.beltH * 1.18, 0.028 * S, 0.014 * S, 0.008 * S, 0.005 * S, { face: '+z' }), matMetal);
    buckleBase.position.set(0, 0, 0.006 * S);
    buckleGroup.add(buckleBase);

    const bucklePlate = makeMesh('buckle_center_plate', makeRoundedBox(0.072 * S, L.beltH * 0.78, 0.016 * S, 0.004 * S, 2, 2.4), matLiner);
    bucklePlate.position.set(0, 0, 0.015 * S);
    buckleGroup.add(bucklePlate);
    mountSurfaceDecal('decal_buckle_badge', bucklePlate, matDecalBuckle, [0.062 * S, L.beltH * 0.66], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: buckleGroup
    });

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const tab = makeMesh(`buckle_release_tab_${tag}`, makeRoundedBox(0.024 * S, L.beltH * 0.52, 0.020 * S, 0.005 * S, 2, 2.5), matBrass);
        tab.position.set(sgn * 0.062 * S, 0, 0.008 * S);
        const rivet = makeMesh(`buckle_rivet_${tag}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4), matBrass);
        rivet.position.set(sgn * 0.044 * S, L.beltH * 0.42, 0.016 * S);
        buckleGroup.add(tab, rivet);
    }

    const bucklePip = makeMesh('buckle_status_pip', makeRoundedBox(0.018 * S, 0.007 * S, 0.008 * S, 0.002 * S, 2, 2.3), matGlow, false);
    bucklePip.position.set(0, L.beltH * 0.44, 0.018 * S);
    buckleGroup.add(bucklePip);

    const keeperFrame = evalBeltFrame(0.32, L.beltThick * 0.46, 0);
    const keeper = makeMesh('belt_tail_keeper', makeRoundedBox(0.024 * S, L.beltH * 1.18, 0.022 * S, 0.005 * S, 2, 2.4), matBrass);
    keeper.position.set(keeperFrame.pos[0], keeperFrame.pos[1], keeperFrame.pos[2]);
    keeper.rotation.y = keeperFrame.rotY;
    beltRoot.add(keeper);

    // ---- Front-Left Dual Mag Pouch with Hinged Lid (lid_pivot) ----
    const magAng = 0.74;
    const magFrame = evalBeltFrame(magAng, L.beltThick * 0.35, -0.012 * S);
    const magAnchor = markNamedPart(makeGroup('mag_pouch_group'));
    magAnchor.position.set(magFrame.pos[0], magFrame.pos[1], magFrame.pos[2]);
    magAnchor.rotation.y = magFrame.rotY;
    beltRoot.add(magAnchor);

    const magBody = makeMesh('mag_pouch_body', makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.011 * S, L.pouchH * 0.42, 0.007 * S, { face: '+y' }), matWebbing);
    magBody.position.set(0, 0, L.pouchD * 0.5);
    magAnchor.add(magBody);

    const magBand = makeMesh('mag_pouch_cinch_band', makeRoundedBox(L.pouchW * 1.06, 0.024 * S, L.pouchD * 1.08, 0.005 * S, 2, 2.4), matLeather);
    magBand.position.set(0, -0.010 * S, L.pouchD * 0.5);
    magAnchor.add(magBand);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const magCell = makeMesh(`tactical_mag_${idx + 1}`, makeRoundedBox(L.pouchW * 0.34, L.pouchH * 0.72, L.pouchD * 0.54, 0.006 * S, 2, 2.4), matMetal);
        magCell.position.set(sgn * L.pouchW * 0.22, L.pouchH * 0.14, L.pouchD * 0.5);
        const magStrip = makeMesh(`tactical_mag_charge_${idx + 1}`, makeRoundedBox(L.pouchW * 0.22, 0.008 * S, 0.008 * S, 0.002 * S, 2, 2.2), matGlow, false);
        magStrip.position.set(sgn * L.pouchW * 0.22, L.pouchH * 0.44, L.pouchD * 0.74);
        magAnchor.add(magCell, magStrip);
    }

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', magAnchor, [0, L.pouchH * 0.5, 0.008 * S], {
        role: 'pouch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const lidTop = makeMesh('mag_pouch_lid_top', makeRoundedBox(L.pouchW * 1.04, 0.018 * S, L.pouchD * 1.06, 0.006 * S, 2, 2.4), matLeather);
    lidTop.position.set(0, 0.006 * S, L.pouchD * 0.48);
    const lidFront = makeMesh('mag_pouch_lid_flap', makeRoundedBox(L.pouchW * 0.96, L.pouchH * 0.44, 0.016 * S, 0.005 * S, 2, 2.4), matLeather);
    lidFront.position.set(0, -L.pouchH * 0.20, L.pouchD * 0.98);
    const lidTab = makeMesh('mag_pouch_pull_tab', makeRoundedBox(0.024 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.3), matWebbing);
    lidTab.position.set(0, -L.pouchH * 0.44, L.pouchD * 1.02);
    const lidSnap = makeMesh('mag_pouch_snap_stud', makeRoundedBox(0.016 * S, 0.016 * S, 0.012 * S, 0.005 * S, 2, 2.5), matBrass);
    lidSnap.position.set(0, -L.pouchH * 0.26, L.pouchD * 1.05);
    lidOffset.add(lidTop, lidFront, lidTab, lidSnap);

    // ---- Front-Right Telemetry Comms Case & Prismatic Sliding Cartridge ----
    const commsAng = -0.80;
    const commsFrame = evalBeltFrame(commsAng, L.beltThick * 0.35, -0.006 * S);
    const commsAnchor = markNamedPart(makeGroup('comms_case_group'));
    commsAnchor.position.set(commsFrame.pos[0], commsFrame.pos[1], commsFrame.pos[2]);
    commsAnchor.rotation.y = commsFrame.rotY;
    beltRoot.add(commsAnchor);

    const commsShell = makeMesh('comms_case_shell', makeRecessedPanel(L.commsW, L.commsH, L.commsD, 0.010 * S, L.commsH * 0.35, 0.007 * S, { face: '+y' }), matLiner);
    commsShell.position.set(0, 0, L.commsD * 0.5);
    commsAnchor.add(commsShell);

    const commsScreen = makeMesh('comms_screen_bezel', makeRoundedBox(L.commsW * 0.78, L.commsH * 0.58, 0.012 * S, 0.004 * S, 2, 2.3), matMetal);
    commsScreen.position.set(0, 0.004 * S, L.commsD * 0.96);
    commsAnchor.add(commsScreen);
    mountSurfaceDecal('decal_comms_hud', commsScreen, matDecalComms, [L.commsW * 0.66, L.commsH * 0.48], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: commsAnchor
    });

    const commsAntenna = makeMesh('comms_whip_antenna', makeTaperedTube([
        [L.commsW * 0.34, L.commsH * 0.38, L.commsD * 0.35],
        [L.commsW * 0.36, L.commsH * 0.98, L.commsD * 0.30]
    ], [0.0075 * S, 0.0038 * S], 8, 8), matLiner);
    const commsAntennaTip = makeMesh('comms_antenna_cap', makeRoundedBox(0.012 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.5), matBrass);
    commsAntennaTip.position.set(L.commsW * 0.36, L.commsH * 0.99, L.commsD * 0.30);
    commsAnchor.add(commsAntenna, commsAntennaTip);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tool_pivot', commsAnchor, [0, L.commsH * 0.12, L.commsD * 0.5], {
        role: 'cartridge_slide', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, L.slideMax] }, defaultOpenRatio: openAmount
    }));
    const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_tool_offset', { rot: [0, 0, 0], pos: [0, openAmount * L.slideMax * 0.85, 0] });

    const cartBody = makeMesh('telemetry_cartridge_body', makeRoundedBox(L.commsW * 0.64, L.commsH * 0.66, L.commsD * 0.56, 0.006 * S, 2, 2.4), matMetal);
    const cartCap = makeMesh('telemetry_cartridge_cap', makeRoundedBox(L.commsW * 0.72, 0.016 * S, L.commsD * 0.62, 0.004 * S, 2, 2.4), matBrass);
    cartCap.position.set(0, L.commsH * 0.35, 0);
    const cartLed = makeMesh('telemetry_cartridge_led', makeRoundedBox(L.commsW * 0.32, 0.008 * S, 0.010 * S, 0.002 * S, 2, 2.2), matGlow, false);
    cartLed.position.set(0, L.commsH * 0.36, L.commsD * 0.28);
    drawerOffset.add(cartBody, cartCap, cartLed);

    // ---- Left Hip Tactical Smoke/Flare Canisters & Carabiner (+X) ----
    const canAng = 1.62;
    const canFrame = evalBeltFrame(canAng, L.beltThick * 0.32, -0.014 * S);
    const canAnchor = markNamedPart(makeGroup('canister_rack_group'));
    canAnchor.position.set(canFrame.pos[0], canFrame.pos[1], canFrame.pos[2]);
    canAnchor.rotation.y = canFrame.rotY;
    beltRoot.add(canAnchor);

    const canBackplate = makeMesh('canister_rack_plate', makeRoundedBox(0.112 * S, 0.068 * S, 0.018 * S, 0.005 * S, 2, 2.4), matLiner);
    canBackplate.position.set(0, 0.008 * S, 0.008 * S);
    canAnchor.add(canBackplate);

    const canProfile = [
        [0, -L.canisterH * 0.5],
        [L.rCanister * 0.82, -L.canisterH * 0.5],
        [L.rCanister, -L.canisterH * 0.40],
        [L.rCanister, L.canisterH * 0.34],
        [L.rCanister * 0.74, L.canisterH * 0.44],
        [L.rCanister * 0.52, L.canisterH * 0.5],
        [0, L.canisterH * 0.5]
    ];

    for (const [idx, sgn] of [-1, 1].entries()) {
        const cx = sgn * 0.032 * S;
        const cz = L.rCanister + 0.010 * S;
        const canMesh = makeMesh(`tactical_canister_${idx + 1}`, makeLatheProfile(canProfile, lodSeg(16, 10)), matMetal);
        canMesh.position.set(cx, 0, cz);
        const canBand = makeMesh(`canister_stripe_${idx + 1}`, makeRoundedBox(L.rCanister * 2.12, 0.016 * S, L.rCanister * 2.12, 0.006 * S, 2, 2.5), matBrass);
        canBand.position.set(cx, 0.010 * S, cz);
        const canSpoon = makeMesh(`canister_spoon_${idx + 1}`, makeRoundedBox(0.010 * S, L.canisterH * 0.56, 0.012 * S, 0.003 * S, 2, 2.3), matLiner);
        canSpoon.position.set(cx, 0.008 * S, cz + L.rCanister * 0.96);
        const canPip = makeMesh(`canister_beacon_${idx + 1}`, makeRoundedBox(0.010 * S, 0.008 * S, 0.010 * S, 0.003 * S, 2, 2.4), matGlow, false);
        canPip.position.set(cx, L.canisterH * 0.51, cz);
        canAnchor.add(canMesh, canBand, canSpoon, canPip);
    }

    const carabinerFrame = evalBeltFrame(1.18, L.beltThick * 0.45, -L.beltH * 0.56);
    const carabinerGeo = makeTaperedTube([
        [0, 0.022 * S, 0],
        [0.016 * S, 0.006 * S, 0.008 * S],
        [0.012 * S, -0.024 * S, 0.010 * S],
        [-0.012 * S, -0.024 * S, 0.010 * S],
        [-0.016 * S, 0.006 * S, 0.008 * S],
        [0, 0.022 * S, 0]
    ], 0.0055 * S, 14, 6);
    const carabiner = makeMesh('belt_carabiner_clip', carabinerGeo, matBrass);
    carabiner.position.set(carabinerFrame.pos[0], carabinerFrame.pos[1], carabinerFrame.pos[2]);
    carabiner.rotation.y = carabinerFrame.rotY;
    beltRoot.add(carabiner);

    // ---- Rear Lumbar IFAK Medical Pack (-Z, back_34 & top_down hero detail) ----
    const ifakFrame = evalBeltFrame(Math.PI, L.beltThick * 0.34, 0.002 * S);
    const ifakAnchor = markNamedPart(makeGroup('lumbar_ifak_group'));
    ifakAnchor.position.set(ifakFrame.pos[0], ifakFrame.pos[1], ifakFrame.pos[2]);
    ifakAnchor.rotation.y = ifakFrame.rotY;
    beltRoot.add(ifakAnchor);

    const ifakBody = makeMesh('lumbar_ifak_body', makeRoundedBox(L.ifakW, L.ifakH, L.ifakD, 0.016 * S, 2, 2.45), matWebbing);
    ifakBody.position.set(0, 0, L.ifakD * 0.5);
    ifakAnchor.add(ifakBody);

    mountSurfaceDecal('decal_ifak_patch', ifakBody, matDecalIfak, [L.ifakW * 0.52, L.ifakH * 0.52], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: ifakAnchor
    });

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const strap = makeMesh(`ifak_strap_${tag}`, makeRoundedBox(0.020 * S, L.ifakH * 1.07, L.ifakD * 1.06, 0.004 * S, 2, 2.3), matLeather);
        strap.position.set(sgn * L.ifakW * 0.34, 0, L.ifakD * 0.5);
        const buckle = makeMesh(`ifak_buckle_${tag}`, makeRoundedBox(0.026 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4), matBrass);
        buckle.position.set(sgn * L.ifakW * 0.34, 0, L.ifakD * 1.02);
        ifakAnchor.add(strap, buckle);
    }

    const ifakHandle = makeMesh('ifak_top_handle', makeTaperedTube([
        [-0.044 * S, L.ifakH * 0.46, L.ifakD * 0.48],
        [-0.032 * S, L.ifakH * 0.64, L.ifakD * 0.48],
        [0.032 * S, L.ifakH * 0.64, L.ifakD * 0.48],
        [0.044 * S, L.ifakH * 0.46, L.ifakD * 0.48]
    ], 0.0075 * S, 12, 6), matLiner);
    ifakAnchor.add(ifakHandle);

    // ---- Conditional Right-Hip Quick-Draw Holster (hasHolster) ----
    const holsterAng = -1.58;
    const holsterFrame = evalBeltFrame(holsterAng, L.beltThick * 0.34, 0);
    const holsterAnchor = markNamedPart(makeGroup('hip_holster_group'));
    holsterAnchor.position.set(holsterFrame.pos[0], holsterFrame.pos[1], holsterFrame.pos[2]);
    holsterAnchor.rotation.y = holsterFrame.rotY;
    beltRoot.add(holsterAnchor);

    if (L.hasHolster) {
        const hanger = makeMesh('holster_belt_hanger', makeRoundedBox(0.054 * S, 0.118 * S, 0.020 * S, 0.005 * S, 2, 2.4), matLiner);
        hanger.position.set(0, -0.024 * S, 0.008 * S);

        const holsterGeo = makeLoftSurface([
            [0, -0.036 * S, 0.032 * S],
            [0, -0.105 * S, 0.034 * S],
            [0, -0.182 * S, 0.030 * S]
        ], [
            { t: 0, profile: chamferRect, scaleX: 0.044 * S, scaleY: 0.088 * S },
            { t: 0.5, profile: chamferRect, scaleX: 0.040 * S, scaleY: 0.074 * S },
            { t: 1, profile: chamferRect, scaleX: 0.032 * S, scaleY: 0.048 * S }
        ], { tubularSeg: 10, radialSeg: 8, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] });
        const holsterShell = makeMesh('holster_kydex_shell', holsterGeo, matLiner);

        const holsterStrap = makeMesh('holster_retention_strap', makeRoundedBox(0.082 * S, 0.020 * S, 0.048 * S, 0.005 * S, 2, 2.3), matLeather);
        holsterStrap.position.set(0, -0.046 * S, 0.032 * S);
        const holsterRivet = makeMesh('holster_lock_rivet', makeRoundedBox(0.014 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.5), matBrass);
        holsterRivet.position.set(0.018 * S, -0.046 * S, 0.056 * S);
        const legLoop = makeMesh('holster_leg_anchor', makeRoundedBox(0.038 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.4), matMetal);
        legLoop.position.set(0, -0.186 * S, 0.028 * S);
        holsterAnchor.add(hanger, holsterShell, holsterStrap, holsterRivet, legLoop);
    }

    // ---- Conditional Tier 2: Rear-Left Rolled Dump Pouch (pouchTier >= 2) ----
    if (L.pouchTier >= 2) {
        const dumpAng = 2.38;
        const dumpFrame = evalBeltFrame(dumpAng, L.beltThick * 0.35, -0.018 * S);
        const dumpAnchor = markNamedPart(makeGroup('dump_pouch_group'));
        dumpAnchor.position.set(dumpFrame.pos[0], dumpFrame.pos[1], dumpFrame.pos[2]);
        dumpAnchor.rotation.y = dumpFrame.rotY;
        beltRoot.add(dumpAnchor);

        const dumpBag = makeMesh('dump_pouch_bag', makeRoundedBox(0.094 * S, 0.118 * S, 0.052 * S, 0.016 * S, 2, 2.45, 0.88), matLeather);
        dumpBag.position.set(0, 0, 0.028 * S);
        const dumpCollar = makeMesh('dump_pouch_collar', makeRoundedBox(0.088 * S, 0.022 * S, 0.048 * S, 0.007 * S, 2, 2.4), matWebbing);
        dumpCollar.position.set(0, 0.058 * S, 0.028 * S);
        const dumpToggle = makeMesh('dump_pouch_cordlock', makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.5), matBrass);
        dumpToggle.position.set(0, 0.058 * S, 0.056 * S);
        dumpAnchor.add(dumpBag, dumpCollar, dumpToggle);
    }

    // ---- Conditional Tier 3: Rear-Right Tactical Flashlight & Multitool Rig (pouchTier >= 3) ----
    if (L.pouchTier >= 3) {
        const torchAng = -2.38;
        const torchFrame = evalBeltFrame(torchAng, L.beltThick * 0.35, -0.010 * S);
        const torchAnchor = markNamedPart(makeGroup('torch_holster_group'));
        torchAnchor.position.set(torchFrame.pos[0], torchFrame.pos[1], torchFrame.pos[2]);
        torchAnchor.rotation.y = torchFrame.rotY;
        beltRoot.add(torchAnchor);

        const torchSheath = makeMesh('torch_sheath_body', makeRoundedBox(0.068 * S, 0.098 * S, 0.044 * S, 0.010 * S, 2, 2.4), matWebbing);
        torchSheath.position.set(0, 0, 0.024 * S);

        const rTorch = 0.017 * S;
        const torchGeo = makeLatheProfile([
            [0, -0.058 * S],
            [rTorch * 0.85, -0.058 * S],
            [rTorch, -0.048 * S],
            [rTorch, 0.036 * S],
            [rTorch * 1.24, 0.048 * S],
            [rTorch * 1.24, 0.064 * S],
            [0, 0.064 * S]
        ], lodSeg(14, 10));
        const torchBody = makeMesh('tactical_flashlight_body', torchGeo, matMetal);
        torchBody.position.set(0, 0.016 * S, 0.028 * S);
        const torchLens = makeMesh('tactical_flashlight_lens', makeRoundedBox(rTorch * 1.8, 0.008 * S, rTorch * 1.8, 0.004 * S, 2, 2.5), matGlass, false);
        torchLens.position.set(0, 0.082 * S, 0.028 * S);
        const torchCore = makeMesh('tactical_flashlight_emitter', makeRoundedBox(rTorch * 1.1, 0.006 * S, rTorch * 1.1, 0.003 * S, 2, 2.4), matGlow, false);
        torchCore.position.set(0, 0.078 * S, 0.028 * S);
        torchAnchor.add(torchSheath, torchBody, torchLens, torchCore);
    }

    // ---- Sockets & Analytical Physics Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('hip_holster_r', holsterAnchor, [0, -0.05 * S, 0.036 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'tool'] });
    addSocket('belt_pouch_l', magAnchor, [0, L.pouchH * 0.55, L.pouchD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({ name: 'col_belt_front', type: 'box', parentNode: animGroup, center: [0, 0, L.beltRz + 0.025 * S], halfExtents: [L.beltRx * 0.92, 0.075 * S, 0.045 * S], layer: 'equipment' });
    addCollider({ name: 'col_belt_back', type: 'box', parentNode: animGroup, center: [0, 0, -(L.beltRz + 0.036 * S)], halfExtents: [L.beltRx * 0.88, 0.070 * S, 0.048 * S], layer: 'equipment' });
    addCollider({ name: 'col_belt_l', type: 'box', parentNode: animGroup, center: [L.beltRx + 0.030 * S, -0.01 * S, 0], halfExtents: [0.048 * S, 0.075 * S, L.beltRz * 0.85], layer: 'equipment' });
    addCollider({ name: 'col_belt_r', type: 'box', parentNode: animGroup, center: [-(L.beltRx + 0.032 * S), L.hasHolster ? -0.045 * S : -0.01 * S, 0], halfExtents: [0.048 * S, L.hasHolster ? 0.125 * S : 0.075 * S, L.beltRz * 0.85], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}