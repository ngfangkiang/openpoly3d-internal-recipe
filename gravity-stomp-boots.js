// Asset: gravity_stomp_boots | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted sci-fi exosuit gravity stomp boots with prismatic shock soles, hinged shin guards, and calf thrusters.
// Rig: hinge_mechanism | Pivot: attach-point (locked at y = 0) | 100% Procedural Three.js r187+

export const meta = {
    id: 'gravity_stomp_boots',
    name: 'Gravity Stomp Boots',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_feet', 'gravity_stomp', 'articulated_shock_soles'],
    sceneTags: ['boots', 'wearable', 'scifi', 'exosuit', 'gravity', 'armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titan_cobalt', options: ['titan_cobalt', 'hazard_forge', 'void_obsidian'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        stanceWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        stompCharge: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasShinThrusters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Titan Cobalt Ready',
            values: { colorway: 'titan_cobalt', fitClearance: 1.0, stanceWidth: 1.0, stompCharge: 0.0, hasShinThrusters: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Compact',
            values: { colorway: 'titan_cobalt', fitClearance: 0.9, stanceWidth: 0.85, stompCharge: 0.0, hasShinThrusters: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Siege Forge',
            values: { colorway: 'hazard_forge', fitClearance: 1.2, stanceWidth: 1.25, stompCharge: 0.5, hasShinThrusters: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Overcharged Night Stomp',
            values: { colorway: 'void_obsidian', fitClearance: 1.05, stanceWidth: 1.05, stompCharge: 1.0, hasShinThrusters: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Forge Walkers',
            values: { colorway: 'hazard_forge', fitClearance: 1.1, stanceWidth: 0.95, stompCharge: 0.25, hasShinThrusters: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scifi_exo_gauntlets', 'gravity_shockwave_ring_vfx', 'tactical_visored_helmet', 'orbital_drop_jetpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titan_cobalt', 'hazard_forge', 'void_obsidian'], 'titan_cobalt');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const stanceWidth = clamp(options.stanceWidth, 0.85, 1.25, 1.0);
    const stompCharge = clamp(options.stompCharge, 0.0, 1.0, 0.0);
    const hasShinThrusters = options.hasShinThrusters !== undefined ? Boolean(options.hasShinThrusters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, stanceWidth, stompCharge, hasShinThrusters, nightMode, scale: S });

    const PALETTES = {
        titan_cobalt: { armor: '#2F6FD6', trim: '#3A414A', metal: '#B8C4D0', accent: '#D4A24C', liner: '#2E333B', core: '#00E5FF' },
        hazard_forge: { armor: '#D97B29', trim: '#343A42', metal: '#A6B2BE', accent: '#E5B94E', liner: '#2A2D32', core: '#FF9E2C' },
        void_obsidian: { armor: '#3A414A', trim: '#232830', metal: '#9AA8B8', accent: '#C93B4B', liner: '#1F232A', core: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.titan_cobalt;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: roleProfile.recommendedPauldronsTier });

    const L = strictLayout({
        S,
        stanceX: 0.165 * S * stanceWidth,
        soleW: 0.175 * S * fitClearance,
        soleH: 0.056 * S,
        soleL: 0.315 * S,
        vampW: 0.155 * S * fitClearance,
        vampH: 0.105 * S,
        vampL: 0.275 * S,
        cuffW: 0.148 * S * fitClearance,
        cuffH: 0.245 * S,
        cuffD: 0.158 * S * fitClearance,
        bootH: 0.435 * S,
        stompStroke: 0.038 * S,
        stompDrop: stompCharge * 0.032 * S,
        rGyro: 0.042 * S,
        rPiston: 0.015 * S,
        rNozzle: 0.026 * S,
        rCollar: 0.068 * S * fitClearance,
        rBolt: 0.010 * S,
        fitPad: (clr.strapClearance || 0.012) * S
    });

    const matArmor = makeMat('mat_boot_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_boot_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matLiner = makeMat('mat_boot_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_boot_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_boot_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_boot_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matCore = makeMat('mat_boot_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalShin = makeCanvasDecal('mat_boot_shin_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242C';
        ctx.fillRect(10, 12, w - 20, h - 24);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 18, w - 32, h - 36);
        ctx.fillStyle = pal.accent;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(24 + i * 36, h - 26);
            ctx.lineTo(42 + i * 36, h - 26);
            ctx.lineTo(54 + i * 36, h - 54);
            ctx.lineTo(36 + i * 36, h - 54);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('GRAV-09', w * 0.5, 92, w - 48);
        ctx.fillStyle = pal.core;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('STOMP MK-IV', w * 0.5, 134, w - 48);
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.08, dayEmissive: pal.core, dayEmissiveIntensity: 0.06, nightEmissive: pal.core, nightEmissiveIntensity: 0.45 });

    const matDecalDial = makeCanvasDecal('mat_boot_dial_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#181E26';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, Math.PI * 0.75, Math.PI * 2.25);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + w * 0.24, cy - h * 0.20);
        ctx.stroke();
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('9.8G', cx, cy + 56, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.1, dayEmissive: pal.core, dayEmissiveIntensity: 0.12, nightEmissive: pal.core, nightEmissiveIntensity: 0.85 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titan_cobalt;
        if (matByName.mat_boot_armor) matByName.mat_boot_armor.color.set(p.armor);
        if (matByName.mat_boot_trim) matByName.mat_boot_trim.color.set(p.trim);
        if (matByName.mat_boot_metal) matByName.mat_boot_metal.color.set(p.metal);
        if (matByName.mat_boot_accent) matByName.mat_boot_accent.color.set(p.accent);
        if (matByName.mat_boot_liner) matByName.mat_boot_liner.color.set(p.liner);
        if (matByName.mat_boot_core) {
            matByName.mat_boot_core.color.set(p.core);
            setDayEmissive(matByName.mat_boot_core, p.core, 0.28);
            setNightEmissive(matByName.mat_boot_core, p.core, 1.55);
        }
    });

    // Watertight lathe profiles for reusable cylindrical hardware
    const gyroPuckGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rGyro * 0.86, -0.022 * S], [L.rGyro, -0.012 * S],
        [L.rGyro, 0.012 * S], [L.rGyro * 0.82, 0.022 * S], [L.rGyro * 0.52, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const pistonBarrelGeo = makeLatheProfile([
        [0, 0], [L.rPiston * 1.18, 0], [L.rPiston * 1.18, 0.068 * S],
        [L.rPiston * 0.92, 0.074 * S], [0, 0.074 * S]
    ], 12);
    const pistonRodGeo = makeLatheProfile([
        [0, 0], [L.rPiston * 0.68, 0], [L.rPiston * 0.68, 0.078 * S], [0, 0.078 * S]
    ], 10);
    const nozzleGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.72, 0], [L.rNozzle * 0.82, 0.018 * S],
        [L.rNozzle, 0.052 * S], [L.rNozzle * 0.86, 0.056 * S], [0, 0.044 * S]
    ], 14);
    const collarRingGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 0.94, 0], [L.rCollar * 1.06, 0.018 * S],
        [L.rCollar * 1.04, 0.052 * S], [L.rCollar * 0.84, 0.060 * S],
        [L.rCollar * 0.70, 0.042 * S], [L.rCollar * 0.68, 0.014 * S], [0, 0.014 * S]
    ], 18);

    const toeClawPts = [
        [-0.018 * S, 0], [0.018 * S, 0], [0.026 * S, 0.026 * S],
        [0.012 * S, 0.062 * S], [-0.012 * S, 0.052 * S], [-0.022 * S, 0.020 * S]
    ];
    const toeClawGeo = makeBeveledExtrude(toeClawPts, 0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 });

    const boots = [
        { side: 'l', sgn: 1 },
        { side: 'r', sgn: -1 }
    ];

    for (const { side, sgn } of boots) {
        const bootAnchor = markNamedPart(makeGroup(`boot_assembly_${side}`));
        bootAnchor.position.set(sgn * L.stanceX, 0, 0);
        animGroup.add(bootAnchor);

        // Heroic slight outward stance baked into non-pivot offset group
        const bootHost = makeOffsetGroup(bootAnchor, `boot_stance_${side}_offset`, {
            rot: [0, sgn * 0.11, 0],
            pos: [0, 0, 0]
        });

        // 1. Prismatic Magnetic Stomp Sole Platform (moves down/up along Y during stomp)
        const solePivot = markNamedPart(mountPivotAtLocal(`stomp_sole_${side}_pivot`, bootHost, [0, L.soleH * 0.5, 0.02 * S], {
            role: 'stomp_plate', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [-L.stompStroke, 0] }, defaultOpenRatio: stompCharge
        }));
        const soleOffset = makeOffsetGroup(solePivot, `stomp_sole_${side}_offset`, {
            rot: [0, 0, 0],
            pos: [0, 0, 0]
        });

        const soleBase = markNamedPart(makeMesh(
            `sole_plate_${side}`,
            makeRoundedBox(L.soleW, L.soleH, L.soleL, 0.014 * S, 2, 2.35),
            matTrim
        ));
        soleOffset.add(soleBase);

        // Stepped glowing gravity emitter channel inset slightly inside perimeter (zero coplanar Z-fighting)
        const gravRing = makeMesh(
            `sole_gravity_ring_${side}`,
            makeRoundedBox(L.soleW + 0.012 * S, 0.016 * S, L.soleL - 0.022 * S, 0.006 * S, 2, 2.4),
            matCore,
            false
        );
        gravRing.position.set(0, -0.002 * S, 0);
        soleOffset.add(gravRing);

        // Sole armor bumper collar above glow channel
        const soleRim = makeMesh(
            `sole_armor_rim_${side}`,
            makeRoundedBox(L.soleW - 0.010 * S, 0.022 * S, L.soleL - 0.016 * S, 0.008 * S, 2, 2.3),
            matMetal
        );
        soleRim.position.set(0, L.soleH * 0.5 - 0.004 * S, 0);
        soleOffset.add(soleRim);

        // 3 heavy traction cleats embedded cleanly into sole underside
        const cleatZs = [L.soleL * 0.34, 0, -L.soleL * 0.34];
        for (const [ci, cz] of cleatZs.entries()) {
            const cleat = makeMesh(
                `sole_cleat_${ci + 1}_${side}`,
                makeRoundedBox(L.soleW * 0.84, 0.018 * S, 0.056 * S, 0.005 * S, 2, 2.2),
                matTrim
            );
            cleat.position.set(0, -L.soleH * 0.5 + 0.009 * S, cz);
            soleOffset.add(cleat);
        }

        // Twin forged steel toe-bumper claws gripping front of sole
        for (const [ti, tx] of [-0.044 * S, 0.044 * S].entries()) {
            const claw = makeMesh(`toe_claw_${ti + 1}_${side}`, toeClawGeo, matMetal);
            claw.position.set(tx, -L.soleH * 0.25, L.soleL * 0.45);
            soleOffset.add(claw);
        }

        // Socket for ground stomp shockwave VFX
        addSocket(`stomp_impact_${side}`, soleOffset, [0, -L.soleH * 0.5, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

        // 2. Upper Boot Chassis (drops slightly toward sole when stompCharge increases)
        const chassisGroup = makeGroup(`boot_chassis_${side}`);
        chassisGroup.position.set(0, L.soleH + 0.018 * S - L.stompDrop * 0.55, 0.012 * S);
        bootHost.add(chassisGroup);

        // Central hydraulic compression core bridging sole and vamp (eliminates floating gap)
        const shockCore = makeMesh(
            `shock_core_${side}`,
            makeRoundedBox(L.vampW * 0.72, 0.046 * S, L.vampL * 0.72, 0.010 * S, 2, 2.3),
            matTrim
        );
        shockCore.position.set(0, -0.012 * S, 0);
        chassisGroup.add(shockCore);

        // Side telescoping shock absorber pistons bridging sole rim and boot chassis
        for (const [pi, px] of [-L.vampW * 0.46, L.vampW * 0.46].entries()) {
            const barrel = makeMesh(`shock_barrel_${pi + 1}_${side}`, pistonBarrelGeo, matAccent);
            barrel.position.set(px, 0.018 * S, -0.015 * S);
            barrel.rotation.x = Math.PI;
            chassisGroup.add(barrel);

            const rod = makeMesh(`shock_rod_${pi + 1}_${side}`, pistonRodGeo, matMetal);
            rod.position.set(px, L.soleH * 0.25, -0.022 * S);
            soleOffset.add(rod);
        }

        // Armored Foot Vamp
        const vamp = markNamedPart(makeMesh(
            `boot_vamp_${side}`,
            makeRoundedBox(L.vampW, L.vampH, L.vampL, 0.028 * S, 2, 2.45, 0.90),
            matArmor
        ));
        vamp.position.set(0, L.vampH * 0.5, 0.008 * S);
        chassisGroup.add(vamp);

        // Sculpted Armored Toe Dome
        const toeDome = makeMesh(
            `toe_dome_${side}`,
            makeRoundedBox(L.vampW * 0.92, L.vampH * 0.84, 0.115 * S, 0.032 * S, 2, 2.55, 0.84),
            matArmor
        );
        toeDome.position.set(0, L.vampH * 0.44, L.vampL * 0.34);
        chassisGroup.add(toeDome);

        const toeRidge = makeMesh(
            `toe_ridge_${side}`,
            makeRoundedBox(0.038 * S, 0.032 * S, 0.095 * S, 0.009 * S, 2, 2.4),
            matAccent
        );
        toeRidge.position.set(0, L.vampH * 0.84, L.vampL * 0.30);
        toeRidge.rotation.x = 0.22;
        chassisGroup.add(toeRidge);

        // Heel Counter Armor Block
        const heelBlock = makeMesh(
            `heel_counter_${side}`,
            makeRoundedBox(L.vampW * 0.98, L.vampH * 1.04, 0.092 * S, 0.022 * S, 2, 2.35),
            matMetal
        );
        heelBlock.position.set(0, L.vampH * 0.52, -L.vampL * 0.36);
        chassisGroup.add(heelBlock);

        // Instep Magnetic Clamp Strap + Buckle
        const strapGeo = makeTaperedTube([
            [-L.vampW * 0.51, L.vampH * 0.36, 0.038 * S],
            [-L.vampW * 0.44, L.vampH * 0.96, 0.048 * S],
            [0, L.vampH * 1.12, 0.056 * S],
            [L.vampW * 0.44, L.vampH * 0.96, 0.048 * S],
            [L.vampW * 0.51, L.vampH * 0.36, 0.038 * S]
        ], [0.016 * S, 0.018 * S, 0.020 * S, 0.018 * S, 0.016 * S], 14, 8, { profile: 'strap', aspect: 0.45 });
        chassisGroup.add(makeMesh(`instep_strap_${side}`, strapGeo, matTrim));

        const buckle = makeMesh(
            `instep_buckle_${side}`,
            makeRoundedBox(0.056 * S, 0.026 * S, 0.044 * S, 0.007 * S, 2, 2.4),
            matAccent
        );
        buckle.position.set(0, L.vampH * 1.10, 0.058 * S);
        buckle.rotation.x = 0.28;
        chassisGroup.add(buckle);

        // 3. Lower Calf Shaft & Cushioned Inner Liner (Top-Down Polish)
        const shaft = markNamedPart(makeMesh(
            `boot_shaft_${side}`,
            makeRoundedBox(L.cuffW, L.cuffH, L.cuffD, 0.032 * S, 2, 2.5, 1.08),
            matArmor
        ));
        shaft.position.set(0, L.vampH * 0.78 + L.cuffH * 0.5, -0.048 * S);
        chassisGroup.add(shaft);

        const collarLiner = makeMesh(`boot_collar_liner_${side}`, collarRingGeo, matLiner);
        collarLiner.position.set(0, L.vampH * 0.78 + L.cuffH - 0.016 * S, -0.048 * S);
        chassisGroup.add(collarLiner);

        // Upper Calf Lock Strap
        const upperStrap = makeMesh(
            `calf_lock_strap_${side}`,
            makeRoundedBox(L.cuffW + 0.018 * S, 0.034 * S, L.cuffD + 0.016 * S, 0.012 * S, 2, 2.4),
            matTrim
        );
        upperStrap.position.set(0, L.vampH * 0.78 + L.cuffH * 0.78, -0.048 * S);
        chassisGroup.add(upperStrap);

        // Ankle Gyro-Pucks (Outer & Inner Bearings)
        for (const [gi, gx] of [-L.cuffW * 0.52, L.cuffW * 0.52].entries()) {
            const puck = makeMesh(`ankle_gyro_${gi + 1}_${side}`, gyroPuckGeo, matMetal);
            puck.position.set(gx, L.vampH * 0.92, -0.038 * S);
            puck.rotation.z = gx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            chassisGroup.add(puck);
        }

        // Standard Energy Core Node (`core_pivot`) on outer Left ankle gyro + matching right cap
        if (side === 'l') {
            const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisGroup, [L.cuffW * 0.52 + 0.024 * S, L.vampH * 0.92, -0.038 * S], {
                role: 'energy_core', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] },
                idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
            }));
            corePivot.add(makeMesh('gravity_core_crystal', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matCore, false));
        } else {
            const capGem = makeMesh('ankle_cap_gem_r', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matCore, false);
            capGem.position.set(-L.cuffW * 0.52 - 0.022 * S, L.vampH * 0.92, -0.038 * S);
            chassisGroup.add(capGem);
        }

        // 4. Hinged Front Shin Armor Shield (`shin_guard_l/r_pivot`)
        const shinPivot = markNamedPart(mountPivotAtLocal(`shin_guard_${side}_pivot`, chassisGroup, [0, L.vampH * 0.96, 0.022 * S], {
            role: 'shin_armor', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-26, 10] }, defaultOpenRatio: stompCharge
        }));
        const shinOffset = makeOffsetGroup(shinPivot, `shin_guard_${side}_offset`, {
            rot: [-0.08 - stompCharge * 0.14, 0, 0],
            pos: [0, 0, 0]
        });

        const shinPlate = markNamedPart(makeMesh(
            `shin_armor_plate_${side}`,
            makeCurvedPatch(L.cuffW * 1.06, L.cuffH * 0.88, 0.024 * S, 0.42, 0.14, { segX: 8, segY: 8 }),
            matArmor
        ));
        shinPlate.position.set(0, L.cuffH * 0.44, 0.028 * S);
        shinOffset.add(shinPlate);

        const shinBezel = makeMesh(
            `shin_telemetry_bezel_${side}`,
            makeRecessedPanel(L.cuffW * 0.64, L.cuffH * 0.46, 0.022 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }),
            matMetal
        );
        shinBezel.position.set(0, L.cuffH * 0.48, 0.036 * S);
        shinOffset.add(shinBezel);

        const kneeLip = makeMesh(
            `knee_guard_lip_${side}`,
            makeRoundedBox(L.cuffW * 0.84, 0.044 * S, 0.042 * S, 0.012 * S, 2, 2.45),
            matAccent
        );
        kneeLip.position.set(0, L.cuffH * 0.88, 0.024 * S);
        kneeLip.rotation.x = -0.18;
        shinOffset.add(kneeLip);

        // Oversized 1.8x hex rivets on shin guard corners
        for (const [bi, bx] of [-L.cuffW * 0.36, L.cuffW * 0.36].entries()) {
            const bolt = makeMesh(`shin_bolt_${bi + 1}_${side}`, new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6), matAccent);
            bolt.position.set(bx, L.cuffH * 0.16, 0.036 * S);
            bolt.rotation.x = Math.PI * 0.5;
            shinOffset.add(bolt);
        }

        // Mount crisp hazard stencil decal on the right shin bezel; telemetry dial on left outer pod
        if (side === 'r') {
            mountSurfaceDecal('shin_stencil_decal_r', shinBezel, matDecalShin, [L.cuffW * 0.48, L.cuffH * 0.34], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: shinOffset
            });
            // Asymmetric right-side emergency release lever
            const leverBracket = makeMesh('release_lever_bracket_r', makeRoundedBox(0.028 * S, 0.072 * S, 0.046 * S, 0.007 * S, 2, 2.3), matTrim);
            leverBracket.position.set(-L.cuffW * 0.54, L.vampH * 0.78 + L.cuffH * 0.54, -0.028 * S);
            chassisGroup.add(leverBracket);
            const leverHandle = makeMesh('release_lever_handle_r', makeTaperedTube([
                [-L.cuffW * 0.55, L.vampH * 0.78 + L.cuffH * 0.62, -0.028 * S],
                [-L.cuffW * 0.64, L.vampH * 0.78 + L.cuffH * 0.52, -0.020 * S],
                [-L.cuffW * 0.62, L.vampH * 0.78 + L.cuffH * 0.42, -0.028 * S]
            ], [0.007 * S, 0.008 * S, 0.007 * S], 8, 6), matAccent);
            chassisGroup.add(leverHandle);
        } else {
            // Asymmetric left-side Gravity Telemetry Gauge Module
            const gaugePod = makeMesh('telemetry_gauge_pod_l', makeRoundedBox(0.036 * S, 0.088 * S, 0.088 * S, 0.012 * S, 2, 2.4), matMetal);
            gaugePod.position.set(L.cuffW * 0.54, L.vampH * 0.78 + L.cuffH * 0.54, -0.038 * S);
            chassisGroup.add(gaugePod);

            const gaugeFace = makeMesh('telemetry_gauge_bezel_l', new THREE.CylinderGeometry(0.032 * S, 0.034 * S, 0.016 * S, 16), matTrim);
            gaugeFace.position.set(L.cuffW * 0.54 + 0.018 * S, L.vampH * 0.78 + L.cuffH * 0.54, -0.038 * S);
            gaugeFace.rotation.z = -Math.PI * 0.5;
            chassisGroup.add(gaugeFace);

            mountSurfaceDecal('telemetry_dial_decal_l', gaugePod, matDecalDial, [0.056 * S, 0.056 * S], {
                face: '+x', shape: 'circle', surfaceOffset: 0.011 * S, conformToSurface: 'auto', parent: chassisGroup
            });

            const gaugeGlass = makeMesh('telemetry_gauge_glass_l', new THREE.CylinderGeometry(0.029 * S, 0.029 * S, 0.006 * S, 16), matGlass, false);
            gaugeGlass.position.set(L.cuffW * 0.54 + 0.029 * S, L.vampH * 0.78 + L.cuffH * 0.54, -0.038 * S);
            gaugeGlass.rotation.z = -Math.PI * 0.5;
            chassisGroup.add(gaugeGlass);
        }

        // 5. Rear Calf Gravity Thruster Pod (Structure Knob: `hasShinThrusters`)
        if (hasShinThrusters) {
            const thrusterPivot = markNamedPart(mountPivotAtLocal(`thruster_flap_${side}_pivot`, chassisGroup, [0, L.vampH * 0.78 + L.cuffH * 0.62, -L.cuffD * 0.5 - 0.048 * S], {
                role: 'thruster_vent', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 36] }, defaultOpenRatio: stompCharge
            }));
            const thrusterOffset = makeOffsetGroup(thrusterPivot, `thruster_flap_${side}_offset`, {
                rot: [0.12 + stompCharge * 0.38, 0, 0],
                pos: [0, 0, 0]
            });

            const podHousing = markNamedPart(makeMesh(
                `thruster_pod_${side}`,
                makeRoundedBox(L.cuffW * 0.88, 0.132 * S, 0.072 * S, 0.018 * S, 2, 2.4),
                matArmor
            ));
            podHousing.position.set(0, -0.036 * S, -0.026 * S);
            thrusterOffset.add(podHousing);

            const exhaustBay = makeMesh(
                `thruster_exhaust_bay_${side}`,
                makeRecessedPanel(L.cuffW * 0.70, 0.082 * S, 0.024 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }),
                matTrim
            );
            exhaustBay.position.set(0, -0.040 * S, -0.056 * S);
            thrusterOffset.add(exhaustBay);

            for (const [ni, nx] of [-0.030 * S, 0.030 * S].entries()) {
                const nozzle = makeMesh(`thruster_nozzle_${ni + 1}_${side}`, nozzleGeo, matMetal);
                nozzle.position.set(nx, -0.088 * S, -0.032 * S);
                nozzle.rotation.x = Math.PI * 0.86;
                thrusterOffset.add(nozzle);

                const flameCore = makeMesh(`thruster_core_${ni + 1}_${side}`, new THREE.CylinderGeometry(L.rNozzle * 0.56, L.rNozzle * 0.42, 0.018 * S, 10), matCore, false);
                flameCore.position.set(nx, -0.118 * S, -0.044 * S);
                flameCore.rotation.x = Math.PI * 0.86;
                thrusterOffset.add(flameCore);
            }

            // Side hydraulic pressure conduit linking calf thruster to ankle gyro
            const hoseGeo = makeTaperedTube([
                [sgn * L.cuffW * 0.42, L.vampH * 0.78 + L.cuffH * 0.58, -0.112 * S],
                [sgn * L.cuffW * 0.56, L.vampH * 0.78 + L.cuffH * 0.34, -0.092 * S],
                [sgn * L.cuffW * 0.50, L.vampH * 0.94, -0.044 * S]
            ], [0.008 * S, 0.009 * S, 0.008 * S], 10, 6);
            chassisGroup.add(makeMesh(`thruster_conduit_${side}`, hoseGeo, matTrim));

            addSocket(`thruster_fx_${side}`, thrusterOffset, [0, -0.128 * S, -0.048 * S], [Math.PI * 0.86, 0, 0], { accepts: ['vfx_thruster'] });
        }

        addCollider({
            name: `col_boot_${side}`, type: 'box', parentNode: animGroup,
            center: [sgn * L.stanceX, L.bootH * 0.5, 0.018 * S],
            halfExtents: [L.soleW * 0.55, L.bootH * 0.5, L.soleL * 0.55],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'character_foot_ik' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}