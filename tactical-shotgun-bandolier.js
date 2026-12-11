// Asset: tactical_shotgun_bandolier | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical 12-gauge shotgun bandolier with host-conformed cross-chest harness, articulated pouch flap, and quick-draw shell caddy.
export const meta = {
    id: 'tactical_shotgun_bandolier',
    name: 'Tactical Shotgun Bandolier',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'reload_ammo', 'openable_pouch'],
    sceneTags: ['bandolier', 'ammo_quiver', 'tactical', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'stealth_noir', 'desert_coyote'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        shellCount: { type: 'number', group: 'structure', default: 8, min: 4, max: 12, step: 2 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Standard', values: { colorway: 'ranger_olive', pauldronsTier: 2, strapMode: 'worn', shellCount: 8, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked', values: { colorway: 'stealth_noir', pauldronsTier: 1, strapMode: 'tucked', shellCount: 4, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher', values: { colorway: 'desert_coyote', pauldronsTier: 3, strapMode: 'worn', shellCount: 12, openAmount: 0.6, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops', values: { colorway: 'stealth_noir', pauldronsTier: 2, strapMode: 'worn', shellCount: 10, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Coyote Rig', values: { colorway: 'desert_coyote', pauldronsTier: 1, strapMode: 'worn', shellCount: 6, openAmount: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_nvg_goggles', 'tactical_breacher_pack', 'tactical_pump_shotgun'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'stealth_noir', 'desert_coyote'], 'ranger_olive');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const shellCount = clampInt(options.shellCount, 4, 12, 8);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, strapMode, shellCount, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { fabric: '#3B5E43', leather: '#5A3A22', hull: '#C93B4B', brass: '#D4A24C', metal: '#3A414A', glow: '#00E5FF', decalBg: '#2A4230' },
        stealth_noir: { fabric: '#343A44', leather: '#242830', hull: '#B8323F', brass: '#C49A48', metal: '#525964', glow: '#FF3B6B', decalBg: '#1F232B' },
        desert_coyote: { fabric: '#B58E5E', leather: '#6E4726', hull: '#D97828', brass: '#D4A24C', metal: '#3A414A', glow: '#FF9E2C', decalBg: '#7A5B36' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const backClearZ = Math.max(0.026, clr.backClearZ || 0.032) * S;
    const torsoHalfW = (clr.torsoHalfW || (0.20 + pauldronsTier * 0.022)) * S;
    const shoulderBridgeY = (clr.shoulderBridgeY || (0.22 + pauldronsTier * 0.02)) * S;

    const L = strictLayout({
        S,
        backClearZ,
        torsoHalfW,
        shoulderBridgeY,
        swayY: 0.14 * S,
        spineLen: 0.44 * S,
        spineW: 0.088 * S,
        spineD: 0.024 * S,
        spineTiltZ: -0.62,
        spineCenterY: -0.14 * S,
        spineZ: 0.026 * S,
        rShell: 0.0125 * S,
        rBrass: 0.0138 * S,
        shellLen: 0.070 * S,
        pouchW: 0.135 * S,
        pouchH: 0.145 * S,
        pouchD: 0.068 * S,
        pouchX: 0.105 * S,
        pouchY: -0.055 * S,
        pouchZ: 0.056 * S,
        caddyX: -0.115 * S,
        caddyY: -0.225 * S,
        caddyZ: 0.050 * S,
        rTube: 0.0085 * S,
        rRivet: 0.0055 * S
    });

    const matFabric = makeMat('mat_bandolier_fabric', 'cloth_accent', { color: pal.fabric, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_bandolier_leather', 'primary_surface', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matHull = makeMat('mat_shell_hull', 'secondary_trim', { color: pal.hull, roughness: 0.42, metalness: 0.05, surfaceFinish: 'satin' });
    const matBrass = makeMat('mat_shell_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matMetal = makeMat('mat_tactical_metal', 'metal_hardware', { color: pal.metal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matInner = makeMat('mat_pouch_inner', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02 });
    const matGlow = makeMat('mat_tritium_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_tactical_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.04);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.36)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('12 GA', w * 0.5, h * 0.38, w * 0.78);
        ctx.fillStyle = pal.brass;
        ctx.font = `bold ${Math.round(h * 0.20)}px monospace`;
        ctx.fillText('BUCKSHOT', w * 0.5, h * 0.70, w * 0.78);
    }, { width: 256, height: 192, roughness: 0.76, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_bandolier_fabric) matByName.mat_bandolier_fabric.color.set(p.fabric);
        if (matByName.mat_bandolier_leather) matByName.mat_bandolier_leather.color.set(p.leather);
        if (matByName.mat_shell_hull) matByName.mat_shell_hull.color.set(p.hull);
        if (matByName.mat_shell_brass) matByName.mat_shell_brass.color.set(p.brass);
        if (matByName.mat_tactical_metal) matByName.mat_tactical_metal.color.set(p.metal);
        if (matByName.mat_tritium_glow) {
            matByName.mat_tritium_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_tritium_glow, p.glow, 0.28);
            setNightEmissive(matByName.mat_tritium_glow, p.glow, 1.45);
        }
    });

    // Reusable sculpted 12-gauge shell lathe profiles (closed watertight endpoints [0, y])
    const hullGeo = makeLatheProfile([
        [0, 0],
        [L.rShell * 0.92, 0],
        [L.rShell, 0.004 * S],
        [L.rShell, L.shellLen * 0.68],
        [L.rShell * 0.90, L.shellLen * 0.72],
        [L.rShell * 0.65, L.shellLen * 0.73],
        [0, L.shellLen * 0.73]
    ], 12);
    const brassGeo = makeLatheProfile([
        [0, -L.shellLen * 0.28],
        [L.rBrass * 1.08, -L.shellLen * 0.28],
        [L.rBrass * 1.08, -L.shellLen * 0.23],
        [L.rBrass, -L.shellLen * 0.22],
        [L.rBrass, 0.004 * S],
        [0, 0.004 * S]
    ], 12);

    const buildShellUnit = (prefix) => {
        const g = makeGroup(prefix);
        g.add(makeMesh(`${prefix}_hull`, hullGeo, matHull));
        g.add(makeMesh(`${prefix}_brass`, brassGeo, matBrass));
        return g;
    };

    // 1. Stationary Back-Mount Anchor Plate & Hardware on anim_root (z = 0 mounting face)
    const mountPad = markNamedPart(makeMesh('harness_mount_pad', makeRoundedBox(0.18 * S, 0.16 * S, 0.022 * S, 0.008 * S, 2, 2.4), matLeather));
    mountPad.position.set(0, L.swayY - 0.04 * S, 0.011 * S);
    animGroup.add(mountPad);

    const mountQuilt = makeMesh('harness_mount_quilt', makeRoundedBox(0.145 * S, 0.125 * S, 0.012 * S, 0.005 * S, 2, 2.3), matFabric);
    mountQuilt.position.set(0, L.swayY - 0.04 * S, 0.004 * S);
    animGroup.add(mountQuilt);

    const dRingGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.3);
    for (const [idx, sx] of [-0.072 * S, 0.072 * S].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const bracket = makeMesh(`mount_bracket_${tag}`, makeRoundedBox(0.034 * S, 0.042 * S, 0.028 * S, 0.007 * S, 2, 2.4), matMetal);
        bracket.position.set(sx, L.swayY, L.backClearZ * 0.55);
        const ring = makeMesh(`mount_dring_${tag}`, dRingGeo, matBrass);
        ring.position.set(sx, L.swayY + 0.024 * S, L.backClearZ * 0.72);
        animGroup.add(bracket, ring);
    }

    // 2. Host-Conformed Cross-Chest & Shoulder Harness when strapMode === 'worn'
    if (strapMode === 'worn') {
        const strapStartTop = [-L.torsoHalfW * 0.62, L.swayY + 0.03 * S, L.backClearZ * 0.7];
        const strapEndBot = [L.torsoHalfW * 0.78, -0.22 * S, L.backClearZ * 0.7];
        const crossStrapGeo = makeTorsoConformedStrap(clr, strapStartTop, strapEndBot, {
            mode: 'cross_chest',
            strapWidth: 0.052 * S,
            strapThick: 0.013 * S,
            inBackMountSpace: true,
            zeroOrigin: false
        });
        animGroup.add(markNamedPart(makeMesh('cross_chest_sling', crossStrapGeo, matLeather)));

        const shoulderStart = [L.torsoHalfW * 0.58, L.swayY + 0.02 * S, L.backClearZ * 0.7];
        const shoulderEnd = [L.torsoHalfW * 0.62, -0.16 * S, L.backClearZ * 0.7];
        const stabStrapGeo = makeTorsoConformedStrap(clr, shoulderStart, shoulderEnd, {
            mode: 'over_shoulder',
            strapWidth: 0.036 * S,
            strapThick: 0.011 * S,
            inBackMountSpace: true,
            zeroOrigin: false
        });
        animGroup.add(markNamedPart(makeMesh('stabilizer_strap', stabStrapGeo, matFabric)));

        // Chunky padded shoulder yoke + brass cobra buckle on upper-left sling
        const yokePad = makeMesh('shoulder_yoke_pad', makeRoundedBox(0.072 * S, 0.032 * S, 0.11 * S, 0.010 * S, 2, 2.4), matFabric);
        yokePad.position.set(-L.torsoHalfW * 0.62, L.shoulderBridgeY + 0.015 * S, -0.045 * S);
        yokePad.rotation.z = 0.18;
        const cobraBuckle = makeMesh('cobra_chest_buckle', makeRoundedBox(0.056 * S, 0.046 * S, 0.020 * S, 0.007 * S, 2, 2.4), matBrass);
        cobraBuckle.position.set(-L.torsoHalfW * 0.58, L.swayY + 0.045 * S, L.backClearZ * 0.92);
        cobraBuckle.rotation.z = L.spineTiltZ;
        const cobraLatch = makeMesh('cobra_chest_latch', makeRoundedBox(0.034 * S, 0.026 * S, 0.024 * S, 0.005 * S, 2, 2.3), matMetal);
        cobraLatch.position.set(-L.torsoHalfW * 0.58, L.swayY + 0.045 * S, L.backClearZ * 0.98);
        cobraLatch.rotation.z = L.spineTiltZ;
        animGroup.add(yokePad, cobraBuckle, cobraLatch);
    }

    // 3. Articulated Main Carrier Sway Pivot (strict -4 deg X cap prevents WEARABLE_BACK_CLIP)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.backClearZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Diagonal Bandolier Spine Assembly
    const spineGroup = makeGroup('bandolier_spine_group');
    spineGroup.position.set(0, L.spineCenterY, L.spineZ);
    spineGroup.rotation.z = L.spineTiltZ;
    packSwayPivot.add(spineGroup);

    const spineBase = markNamedPart(makeMesh('bandolier_spine_main', makeRoundedBox(L.spineW, L.spineLen, L.spineD, 0.009 * S, 2, 2.5), matLeather));
    const spineBacking = makeMesh('bandolier_spine_backing', makeRoundedBox(L.spineW * 0.86, L.spineLen * 0.94, 0.012 * S, 0.005 * S, 2, 2.3), matFabric);
    spineBacking.position.set(0, 0, -L.spineD * 0.42);
    spineGroup.add(spineBase, spineBacking);

    for (const [idx, sx] of [-L.spineW * 0.40, L.spineW * 0.40].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const trimRail = makeMesh(`spine_trim_${tag}`, makeRoundedBox(0.010 * S, L.spineLen * 0.94, 0.010 * S, 0.003 * S, 2, 2.3), matFabric);
        trimRail.position.set(sx, 0, L.spineD * 0.46);
        spineGroup.add(trimRail);
    }

    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const [idx, ry] of [-L.spineLen * 0.44, L.spineLen * 0.44].entries()) {
        const capBar = makeMesh(`spine_end_cap_${idx + 1}`, makeRoundedBox(L.spineW * 1.06, 0.026 * S, L.spineD * 1.25, 0.006 * S, 2, 2.4), matMetal);
        capBar.position.set(0, ry, 0.002 * S);
        spineGroup.add(capBar);
        for (const [rIdx, rx] of [-L.spineW * 0.30, L.spineW * 0.30].entries()) {
            const riv = makeMesh(`spine_rivet_${idx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
            riv.position.set(rx, ry, L.spineD * 0.62);
            spineGroup.add(riv);
        }
    }

    // Populate 12-Gauge Shells & Elastic Retention Loops along the Diagonal Spine
    const usableSpan = L.spineLen * 0.76;
    const loopGeo = makeRoundedBox(L.shellLen * 0.44, L.rShell * 2.35, L.rShell * 2.25, 0.005 * S, 2, 2.4);
    for (let i = 0; i < shellCount; i++) {
        const t = shellCount > 1 ? (i / (shellCount - 1)) - 0.5 : 0;
        const sy = t * usableSpan;
        const tilt = (rand() - 0.5) * 0.06;

        const loop = makeMesh(`shell_loop_${i + 1}`, loopGeo, matFabric);
        loop.position.set(0, sy, L.spineD * 0.50 + L.rShell * 0.68);
        spineGroup.add(loop);

        const shell = buildShellUnit(`bandolier_shell_${i + 1}`);
        shell.position.set(-L.shellLen * 0.22, sy, L.spineD * 0.50 + L.rShell * 0.85);
        shell.rotation.set(0, 0, -Math.PI * 0.5 + tilt);
        spineGroup.add(shell);
    }

    // Structural Bridge Struts linking packSwayPivot anchor to diagonal spine & pouches
    packSwayPivot.add(makeStrutBetween('sway_bridge_l', [-0.065 * S, 0.0, -0.004 * S], [-0.08 * S, -0.05 * S, L.spineZ], 0.011 * S, matMetal, { embed: 0.012 * S }));
    packSwayPivot.add(makeStrutBetween('sway_bridge_r', [0.065 * S, 0.0, -0.004 * S], [0.08 * S, -0.05 * S, L.spineZ], 0.011 * S, matMetal, { embed: 0.012 * S }));

    // 4. Asymmetric Upper-Right Utility Shell Pouch with Recessed Interior & Articulated Flap Lid
    const pouchBody = markNamedPart(makeMesh('utility_pouch_body', makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.014 * S, L.pouchH * 0.55, 0.008 * S, { upAxis: '+y' }), matFabric));
    pouchBody.position.set(L.pouchX, L.pouchY, L.pouchZ);
    packSwayPivot.add(pouchBody);

    const pouchLiner = makeMesh('utility_pouch_liner', makeRoundedBox(L.pouchW * 0.76, L.pouchH * 0.42, L.pouchD * 0.68, 0.005 * S, 2, 2.2), matInner);
    pouchLiner.position.set(L.pouchX, L.pouchY + L.pouchH * 0.14, L.pouchZ);
    packSwayPivot.add(pouchLiner);

    // Reserve shells visible inside the pouch when flap opens
    for (const [idx, ox] of [-0.022 * S, 0.022 * S].entries()) {
        const innerShell = buildShellUnit(`pouch_reserve_shell_${idx + 1}`);
        innerShell.position.set(L.pouchX + ox, L.pouchY + L.pouchH * 0.14, L.pouchZ);
        innerShell.rotation.z = (idx === 0 ? 0.05 : -0.05);
        packSwayPivot.add(innerShell);
    }

    const pouchBelt = makeMesh('utility_pouch_strap', makeRoundedBox(L.pouchW * 1.05, 0.024 * S, L.pouchD * 1.04, 0.005 * S, 2, 2.3), matLeather);
    pouchBelt.position.set(L.pouchX, L.pouchY - L.pouchH * 0.18, L.pouchZ);
    const pouchSnapBase = makeMesh('utility_pouch_snap_base', makeRoundedBox(0.030 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.3), matBrass);
    pouchSnapBase.position.set(L.pouchX, L.pouchY - L.pouchH * 0.18, L.pouchZ + L.pouchD * 0.54);
    packSwayPivot.add(pouchBelt, pouchSnapBase);

    // Hinged Flap Lid Pivot at upper-rear rim of utility pouch
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [L.pouchX, L.pouchY + L.pouchH * 0.50, L.pouchZ - L.pouchD * 0.44], {
        role: 'pouch_flap',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const flapOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_open_offset', { rot: [-openAmount * (Math.PI * 0.55), 0, 0] });

    const flapTop = makeMesh('pouch_flap_top', makeRoundedBox(L.pouchW * 1.04, 0.020 * S, L.pouchD * 1.06, 0.007 * S, 2, 2.4), matLeather);
    flapTop.position.set(0, 0.004 * S, L.pouchD * 0.46);
    const flapFront = makeMesh('pouch_flap_front', makeRoundedBox(L.pouchW * 1.02, L.pouchH * 0.52, 0.018 * S, 0.006 * S, 2, 2.4), matLeather);
    flapFront.position.set(0, -L.pouchH * 0.24, L.pouchD * 0.96);
    const flapBuckle = makeMesh('pouch_flap_buckle', makeRoundedBox(0.034 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.3), matBrass);
    flapBuckle.position.set(0, -L.pouchH * 0.42, L.pouchD * 1.03);
    flapOffset.add(flapTop, flapFront, flapBuckle);

    mountSurfaceDecal('pouch_stencil_decal', flapFront, matPatchDecal, [L.pouchW * 0.68, L.pouchH * 0.28], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.008 * S], parent: flapOffset
    });

    // 5. Asymmetric Lower-Left Quick-Draw Shell Caddy & Tritium Locator (arrow_bundle_pivot)
    const bundlePivot = markNamedPart(mountPivotAtLocal('arrow_bundle_pivot', packSwayPivot, [L.caddyX, L.caddyY, L.caddyZ], {
        role: 'ammo_bundle',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const caddyPlate = makeMesh('quickdraw_caddy_plate', makeRoundedBox(0.115 * S, 0.088 * S, 0.028 * S, 0.008 * S, 2, 2.4), matMetal);
    const caddyClip = makeMesh('quickdraw_caddy_clip', makeRoundedBox(0.102 * S, 0.026 * S, 0.044 * S, 0.006 * S, 2, 2.3), matLeather);
    caddyClip.position.set(0, -0.010 * S, 0.012 * S);
    bundlePivot.add(caddyPlate, caddyClip);

    for (const [idx, ox] of [-0.032 * S, 0, 0.032 * S].entries()) {
        const qShell = buildShellUnit(`quickdraw_shell_${idx + 1}`);
        qShell.position.set(ox, -0.014 * S, 0.024 * S);
        qShell.rotation.z = (idx - 1) * 0.045;
        bundlePivot.add(qShell);
    }

    // Localized Tactical Tritium / Chemlight Indicator Tube (<= 10% emissive accent)
    const chemTube = makeMesh('tactical_chemlight_tube', makeTaperedTube([[0.068 * S, -0.038 * S, 0.014 * S], [0.068 * S, 0.042 * S, 0.014 * S]], [L.rTube, L.rTube], 8, 8), matGlow, false);
    const chemCapBot = makeMesh('chemlight_cap_bot', makeRoundedBox(0.022 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.3), matMetal);
    chemCapBot.position.set(0.068 * S, -0.040 * S, 0.014 * S);
    const chemCapTop = makeMesh('chemlight_cap_top', makeRoundedBox(0.022 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.3), matBrass);
    chemCapTop.position.set(0.068 * S, 0.044 * S, 0.014 * S);
    bundlePivot.add(chemTube, chemCapBot, chemCapTop);

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('socket_arrow_draw', packSwayPivot, [L.caddyX, L.caddyY + 0.065 * S, L.caddyZ + 0.024 * S], [0, 0, 0], { accepts: ['projectile'] });
    addSocket('belt_pouch_l', packSwayPivot, [L.pouchX, L.pouchY, L.pouchZ + L.pouchD * 0.55], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_bandolier_pack', type: 'box', parentNode: packSwayPivot,
        center: [0, L.spineCenterY, L.spineZ + 0.032 * S],
        halfExtents: [0.21 * S, 0.22 * S, 0.075 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_mount_harness', type: 'box', parentNode: animGroup,
        center: [0, L.swayY - 0.04 * S, 0.014 * S],
        halfExtents: [0.10 * S, 0.09 * S, 0.022 * S], layer: 'equipment'
    });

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